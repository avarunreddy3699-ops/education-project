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

**Clone does not create a repo.** *Clone* downloads a repo that **already** exists on GitHub. To create your **`education-project`** (or whatever you name it) on GitHub from this computer, use **Publish repository** in GitHub Desktop (see below) or push to an empty repo you create on the website.

Use the website at [github.com](https://github.com) (no extra tools required).

### Create the repo in one step (GitHub Desktop — recommended)

Your code is only on disk until you **publish** it.

1. Open **GitHub Desktop**.
2. **File → Add local repository…** → **Choose…** → select this folder:  
   `C:\Users\ADMIN\OneDrive\TESTING MOU 1\sample project`
3. With that repository selected, use **Repository → Publish repository…** (or the **Publish repository** button on the toolbar).
4. Name the GitHub repository (e.g. `education-project`), pick the owner (`avarunreddy3699-ops` or your user), public or private, then **Publish**.
5. After it finishes, the repo exists on GitHub and will appear in your Desktop sidebar. **Fetch origin** is optional; you already pushed when publishing.

If **Publish repository** is missing or greyed out, sign in under **File → Options → Accounts**, or check **Repository → Repository settings** for a remote that was added by mistake.

### Automated publish (script + token)

If you prefer not to use Desktop’s Publish button, from the project root in PowerShell:

```powershell
$env:GITHUB_TOKEN = "your_classic_or_fine_grained_token"
.\scripts\publish-to-github.ps1
```

Optional: `.\scripts\publish-to-github.ps1 -Owner "your-login" -RepoName "education-project" -Private`  
The script creates `https.github.com/Owner/RepoName` if it does not exist, sets `origin`, and runs `git push -u origin main`. Your token must allow creating repositories (classic: **repo** scope).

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

### GitHub Desktop (repo not showing in the list)

GitHub Desktop only lists repositories you have **added** or **cloned** in the app. Creating a repo on github.com does **not** add it to the sidebar by itself.

1. **Add this folder:** **File → Add local repository…** → **Choose…** → select your project folder (for example `…\sample project` on OneDrive). If Git says “not a repo,” click **create a repository** only if you have no `.git` folder here (this project already has one).
2. **Point `origin` at the new GitHub repo:** **Repository → Repository settings… → Remote** → set **Primary remote repository** to the same URL GitHub shows (e.g. `https://github.com/YOUR_USERNAME/your-new-repo.git`). If you have not set a remote yet, use **Repository → Repository settings… → Remote** and paste that URL, or in a terminal in this folder run `git remote add origin <that-url>` once.
3. **Publish / Push:** Use **Publish repository** (if offered) or **Repository → Push** so `main` exists on GitHub. After that, the repo appears under your GitHub account in Desktop like your other projects.

If Desktop still shows only `sample-project`, that is a **different folder**; your education project lives in this workspace path until you add that path in step 1.

## License

Sample project — use and modify freely.
