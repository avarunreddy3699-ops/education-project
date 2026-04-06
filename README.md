# Education Project

Full-stack **education portal**: FastAPI backend (SQLite), React (Vite) frontend. Docker Compose runs both services for local demos or deployment.

## Requirements

- **Local dev:** Python 3.12+, Node.js 20+, npm
- **Docker:** Docker Engine 24+ and Docker Compose V2

## Run with Docker

1. Copy environment file and set a strong secret:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set `JWT_SECRET`.

2. Build and start (stack name: `education-project`):

   ```bash
   docker compose up --build
   ```

3. Open the app: **http://localhost:8080**  
   The API is available at **http://localhost:4000** (and via `/api` through the web container).

SQLite data persists in the `portal_data` Docker volume.

## Run locally (without Docker)

**Backend** (`backend/`):

```bash
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 4000
```

**Frontend** (`frontend/`):

```bash
npm install
npm run dev
```

Vite dev server proxies `/api` to `http://localhost:4000`.

## GitHub

1. Create a new repository on GitHub (for example `education-project`).
2. From this project folder:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: education portal with Docker"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/education-project.git
   git push -u origin main
   ```

If you use the [GitHub CLI](https://cli.github.com/):

```bash
gh repo create education-project --private --source=. --remote=origin --push
```

## License

Sample project — use and modify freely.
