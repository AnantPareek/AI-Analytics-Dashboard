import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta

def generate_transactions(num_records=12000):
    user_ids = [f"U{str(i).zfill(4)}" for i in range(1, 101)] # 100 users
    merchants = ["Amazon", "Walmart", "Starbucks", "Uber", "Netflix", "Target", "Apple", "Spotify", "Shell", "McDonalds"]
    categories = {
        "Amazon": "Shopping", "Walmart": "Shopping", "Target": "Shopping",
        "Starbucks": "Dining", "McDonalds": "Dining",
        "Uber": "Transport", "Shell": "Transport",
        "Netflix": "Entertainment", "Spotify": "Entertainment",
        "Apple": "Electronics"
    }
    
    start_date = datetime.now() - timedelta(days=365)
    
    data = []
    for _ in range(num_records):
        user = random.choice(user_ids)
        merchant = random.choice(merchants)
        
        # Simulate collaborative filtering patterns:
        # e.g., Even users heavily transact with Starbucks/Target
        if int(user[1:]) % 2 == 0 and merchant in ["Uber", "Amazon"]:
            if random.random() < 0.7: merchant = random.choice(["Starbucks", "Target"])
        # Odd users heavily transact with Uber/Amazon
        if int(user[1:]) % 2 != 0 and merchant in ["Starbucks", "Target"]:
            if random.random() < 0.7: merchant = random.choice(["Uber", "Amazon"])

        category = categories[merchant]
        amount = round(random.uniform(5.0, 200.0), 2)
        
        # Add some anomalies for statistical modeling
        if random.random() < 0.01: # 1% chance of huge transaction
            amount = round(random.uniform(1000.0, 5000.0), 2)
            
        timestamp = start_date + timedelta(days=random.randint(0, 365), hours=random.randint(0, 23), minutes=random.randint(0, 59))
        
        data.append({
            "transaction_id": f"T{random.randint(1000000, 9999999)}",
            "user_id": user,
            "merchant": merchant,
            "category": category,
            "amount": amount,
            "timestamp": timestamp.strftime("%Y-%m-%d %H:%M:%S")
        })
        
    df = pd.DataFrame(data)
    # Sort by timestamp
    df = df.sort_values(by="timestamp").reset_index(drop=True)
    df.to_csv("transactions.csv", index=False)
    print(f"Generated {len(df)} transactions and saved to transactions.csv")

if __name__ == "__main__":
    generate_transactions()
