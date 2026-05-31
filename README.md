# GitHub Analytics API

A REST API that analyzes GitHub users — fetches their profile and repositories, computes a popularity score, and stores everything in MySQL.

> **Live URL:** `github-analytics-api-production.up.railway.app`

---

## Setup

### 1. Clone & Install

```bash
git clone https://github.com/your-username/github-analytics-api.git
cd github-analytics-api
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root:

```env
PORT=8001

DB_HOST=your-mysql-host
DB_PORT=3306
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=github_analytics

GITHUB_TOKEN=your_github_personal_access_token
```

> `GITHUB_TOKEN` is optional but recommended — raises GitHub API rate limit from 60 to 5000 req/hour.  
> Generate one at: GitHub → Settings → Developer Settings → Personal Access Tokens → select `public_repo` scope.

### 3. Initialize the Database

```bash
mysql -u root -p github_analytics < schema.sql
```

### 4. Run

```bash
node server.js
```

---

## Deploying on Render

1. Push your code to GitHub
2. Create a new **Web Service** on [Render](https://render.com) and connect your repo
3. Set **Build Command:** `npm install`
4. Set **Start Command:** `node server.js`
5. Add all environment variables from above under **Environment**
6. For the database, create a new **MySQL** instance on Render (or use PlanetScale / Railway) and use its connection credentials

---

## API Reference

Base URL: `http://localhost:8001/api/v1`

### Analyze a GitHub User
Fetches data from GitHub and stores it in the database. Always call this first for a new user.

```
POST /analyze/:username
```

```json
{
  "success": true,
  "data": {
    "user": { "username": "gaearon", "followers": 87000, ... },
    "analytics": { "total_repo": 100, "totalStars": 34800, "totalForks": 12400, "popularity_score": 284723 }
  }
}
```

---

### Get All Users
```
GET /users
```

### Get a Single User
```
GET /users/:username
```

### Get All Repos for a User
```
GET /users/:username/repos
```

### Get a Single Repository
```
GET /users/:username/repos/:reponame
```

### Delete a User
Deletes the user and all their repositories.
```
DELETE /users/:username
```

---

## Popularity Score Formula

```
popularity_score = (followers × 2) + (total_stars × 3) + total_forks
```
