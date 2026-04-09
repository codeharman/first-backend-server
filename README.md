# 🌍 Countries API

A simple REST API built with Node.js to fetch and filter country data by continent or country name.

## 🚀 Features

- Get all countries
- Filter by continent or country
- Case-insensitive search

## 🛠️ Tech

- Node.js (HTTP module)
- JavaScript (ES Modules)

## ⚙️ Run Locally

```bash
git clone https://github.com/your-username/countries-api.git
cd countries-api
node server.js
```

Server runs at: http://localhost:8000

### 📌 Endpoints
```
GET /api → Get all data
GET /api/continent/:name → Filter by continent
GET /api/country/:name → Filter by country
```