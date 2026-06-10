# BuildFlow

BuildFlow is a clean Phase 1 foundation for a construction estimation and contractor management SaaS.

Tagline: Construction estimation and contractor management in one platform.

## Tech Stack

- Frontend: Next.js, TypeScript, Tailwind CSS
- Backend: Python, Django, Django REST Framework
- Database: PostgreSQL
- Authentication: `djangorestframework-simplejwt` installed as a Phase 2 placeholder

## Project Structure

```text
backend/
  manage.py
  requirements.txt
  .env.example
  buildflow/
    settings.py
    urls.py
    wsgi.py
    asgi.py
  apps/
    accounts/
    companies/
    clients/
    projects/
    dashboard/
frontend/
  package.json
  .env.example
  src/
    app/
    components/
    lib/
```

## PostgreSQL Setup

BuildFlow uses PostgreSQL in Phase 1. PostgreSQL must be installed, running, and the database must exist before migrations can run.

On Windows, install PostgreSQL from the official installer. Then check the service:

```powershell
Get-Service *postgres*
Start-Service postgresql-x64-16
Test-NetConnection localhost -Port 5432
```

The service name can differ by version. If `Start-Service postgresql-x64-16` does not match your machine, use the service name shown by `Get-Service *postgres*`.

Create the database:

```bash
createdb -U postgres buildflow_db
```

You can also create it with pgAdmin:

- Database: `buildflow_db`
- User: `postgres`
- Host: `localhost`
- Port: `5432`

## Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

Edit `backend/.env` and set your local PostgreSQL password.

```env
DEBUG=True
SECRET_KEY=your-secret-key
DATABASE_NAME=buildflow_db
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password
DATABASE_HOST=localhost
DATABASE_PORT=5432
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

Run migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Create a Django admin user:

```bash
python manage.py createsuperuser
```

Optional seed data:

```bash
python manage.py seed_buildflow
```

Run the backend:

```bash
python manage.py runserver 8000
```

Django admin is available at `http://localhost:8000/admin/`.

## Frontend Setup

```bash
cd frontend
copy .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

Frontend environment:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## API Endpoints

Health:

- `GET /api/health/`

Companies:

- `GET /api/companies/`
- `POST /api/companies/`
- `GET /api/companies/{id}/`
- `PUT /api/companies/{id}/`
- `DELETE /api/companies/{id}/`

Clients:

- `GET /api/clients/`
- `POST /api/clients/`
- `GET /api/clients/{id}/`
- `PUT /api/clients/{id}/`
- `DELETE /api/clients/{id}/`

Projects:

- `GET /api/projects/`
- `POST /api/projects/`
- `GET /api/projects/{id}/`
- `PUT /api/projects/{id}/`
- `DELETE /api/projects/{id}/`
- `GET /api/projects/by-status/{status}/`
- `GET /api/projects/by-client/{client_id}/`

Dashboard:

- `GET /api/dashboard/summary/`

## Phase 1 Completed Features

- Django backend setup with modular apps
- PostgreSQL configuration through environment variables
- Django REST Framework serializers, viewsets, and routers
- Accounts foundation model with role choices
- Company profile module
- Client management module
- Project management module
- Basic dashboard summary API
- Admin registration for main models
- Initial migrations
- Optional seed data command
- Next.js dashboard with sidebar, topbar, cards, and tables
- Client, project, company, dashboard, and settings pages
- Frontend loading, error, and empty states
- Frontend connected to backend APIs through `NEXT_PUBLIC_API_URL`

## Phase 2 Planned Features

- JWT register and login
- Access and refresh token handling
- Current user endpoint
- Protected dashboard, company, client, and project APIs
- Frontend login and register pages
- Route protection for main app pages

## Troubleshooting

### PostgreSQL Connection Refused

If Django shows this error:

```text
django.db.utils.OperationalError: connection to server at "localhost", port 5432 failed: Connection refused
```

PostgreSQL is not running, the port is different, or `backend/.env` does not match your local credentials. Start PostgreSQL, confirm `Test-NetConnection localhost -Port 5432`, confirm `buildflow_db` exists, then run migrations again.

### Frontend Cannot Reach Backend

Confirm the backend is running at `http://localhost:8000` and `frontend/.env.local` contains:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Restart `npm run dev` after changing frontend environment variables.
