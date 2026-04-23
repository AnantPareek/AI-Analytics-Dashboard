from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
import os

app = FastAPI(title="AI-Analytics Dashboard API")

# Setup CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ETL Pipeline (Load & Clean)
data_file = "transactions.csv"
if os.path.exists(data_file):
    df = pd.read_csv(data_file)
    df['timestamp'] = pd.to_datetime(df['timestamp'])
else:
    df = pd.DataFrame()

@app.get("/api/kpis")
def get_kpis():
    if df.empty:
        return {"error": "No data available"}
    
    return {
        "total_transactions": len(df),
        "total_volume": float(df['amount'].sum()),
        "unique_users": df['user_id'].nunique(),
        "avg_transaction": float(df['amount'].mean())
    }

@app.get("/api/trends")
def get_trends():
    if df.empty:
        return {"error": "No data available"}
    
    # Statistical modeling: Aggregate by month to find trends
    monthly = df.set_index('timestamp').resample('ME')['amount'].sum().reset_index()
    monthly['timestamp'] = monthly['timestamp'].dt.strftime('%b %Y')
    
    return monthly.to_dict(orient="records")

@app.get("/api/recommendations/{user_id}")
def get_recommendations(user_id: str):
    if df.empty:
        return {"error": "No data available"}
        
    # Machine Learning Engine: Collaborative Filtering
    # Build user-item matrix based on transaction volume
    user_item_matrix = df.groupby(['user_id', 'merchant'])['amount'].sum().unstack(fill_value=0)
    
    if user_id not in user_item_matrix.index:
        return {"error": "User not found"}
        
    # Calculate cosine similarity between users
    user_sim = cosine_similarity(user_item_matrix)
    user_sim_df = pd.DataFrame(user_sim, index=user_item_matrix.index, columns=user_item_matrix.index)
    
    # Get top 5 similar users (excluding self)
    similar_users = user_sim_df[user_id].sort_values(ascending=False)[1:6].index.tolist()
    
    # Get merchants those similar users bought from, but current user hasn't
    current_user_merchants = set(df[df['user_id'] == user_id]['merchant'].unique())
    similar_users_merchants = set(df[df['user_id'].isin(similar_users)]['merchant'].unique())
    
    recommended_merchants = list(similar_users_merchants - current_user_merchants)
    
    if not recommended_merchants:
        # Fallback to overall top merchants if no new recommendations
        recommended_merchants = df['merchant'].value_counts().head(3).index.tolist()
        
    return {"user_id": user_id, "recommendations": recommended_merchants[:3]}

@app.get("/api/users")
def get_users():
    if df.empty:
        return []
    return df['user_id'].unique().tolist()

@app.get("/api/category_distribution")
def get_category_distribution():
    if df.empty:
        return []
    # Group by category
    dist = df.groupby('category')['amount'].sum().reset_index()
    return dist.to_dict(orient="records")
