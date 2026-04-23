# AI-Enhanced Analytics & Insight Dashboard

A full-stack web application that demonstrates ETL pipelines, machine learning engines, and data visualization. Built with FastAPI, Pandas, Scikit-Learn, and React.

## Overview
This project provides an analytics dashboard featuring:
- **KPI Tracking**: Total transactions, volume, unique users, and average transaction size.
- **Trend Analysis**: Monthly transaction volume trends.
- **Category Distribution**: Breakdown of transactions by category.
- **Machine Learning Engine**: Collaborative filtering-based recommendations suggesting merchants to users based on similar purchasing patterns.

## Tech Stack
- **Backend**: Python, FastAPI, Pandas, NumPy, Scikit-Learn
- **Frontend**: React, Vite, Tailwind CSS (assumed based on standard modern stack), Recharts

## Setup

### Backend
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Generate mock data (if applicable) and run the server:
   ```bash
   python data_generator.py
   uvicorn main:app --reload
   ```

### Frontend
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `GET /api/kpis`: Returns high-level metrics.
- `GET /api/trends`: Returns monthly aggregated data.
- `GET /api/users`: Returns a list of unique users.
- `GET /api/category_distribution`: Returns transaction distribution across categories.
- `GET /api/recommendations/{user_id}`: Returns ML-driven merchant recommendations for a given user.
