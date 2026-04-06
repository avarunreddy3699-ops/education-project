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

Use the website at [github.com](https://github.com) (no extra tools required).

1. Sign in and click **New repository**. Name it (for example `education-project`), leave it empty (no README), create it.
2. In your project folder, connect that repository and push (replace the URL with yours):

   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/education-project.git
   git branch -M main
   git push -u origin main
   ```

If `origin` already exists, update it instead:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/education-project.git
git push -u origin main
```

If you have local changes to commit first: `git add .`, then `git commit -m "Your message"`, then `git push`.

## License

Sample project — use and modify freely.
