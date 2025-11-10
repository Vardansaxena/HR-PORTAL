# Neon PostgreSQL Setup Guide

## Step 1: Create Neon Database

1. Go to [neon.tech](https://neon.tech) and sign up/login
2. Click **"Create a project"**
3. Name it `hr-connect` (or any name you prefer)
4. Select a region close to you
5. Click **Create**

## Step 2: Get Connection String

1. In your Neon dashboard, click on your project
2. Go to **Dashboard** tab
3. Find **Connection string** section
4. Copy the connection string (it looks like):
   ```
   postgresql://username:password@ep-xxx-xxx.region.neon.tech/dbname?sslmode=require
   ```

## Step 3: Initialize Database Tables

1. In Neon dashboard, click **SQL Editor**
2. Copy the contents of `server/src/db/init.sql`
3. Paste into the SQL Editor
4. Click **Run** to create the tables

## Step 4: Update Server .env

1. Open `server/.env`
2. Replace the `DATABASE_URL` value with your Neon connection string:
   ```
   DATABASE_URL=postgresql://username:password@ep-xxx.neon.tech/hr_connect?sslmode=require
   ```
3. Save the file

## Step 5: Restart Server

The server will automatically reconnect to Neon PostgreSQL!

## Verify Connection

You should see in the server console:
```
PostgreSQL connected
Server running on port 5000
```

## Tables Created

- `users` - Stores HR and Candidate accounts
- `candidate_profiles` - Stores candidate profile data (linked to users)
