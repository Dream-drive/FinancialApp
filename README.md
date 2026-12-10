# FinancialApp local development

## Run the PHP API and MySQL with Docker

Install and start Docker Desktop, then from the repository root create a local
Compose environment file:

```powershell
Copy-Item .env.example .env
notepad .env
```

The example leaves `DB_ROOT_PASSWORD` empty to match the existing XAMPP local
database setup. You can set a local password in `.env` if preferred. The root
`.env` file is ignored by Git and should not be committed. This empty-password
configuration is intended only for local development.
The Docker MySQL instance has its own isolated data volume; it does not reuse
or modify the database currently managed by XAMPP.

Build and start the API and database:

```powershell
docker compose up --build -d
```

Apply database migrations from inside the PHP container:

```powershell
docker compose exec api php database/migrate.php
```

The migration runner applies pending files in `backend/database/migrations/`;
the quiz seed is in `004_quizzes.sql`. Check the API and quiz catalogue:

```powershell
Invoke-RestMethod http://localhost:8080/api/health
Invoke-RestMethod http://localhost:8080/api/quizzes
```

The database persists in the `mysql_data` Docker volume. `docker compose down`
stops the containers without deleting data. `docker compose down --volumes`
also deletes the database volume.

### Connect the mobile app

Copy `mobile/.env.example` to `mobile/.env` and use the Docker API URLs. The
example uses `localhost`, which works for web and desktop simulators. For an
Android emulator, use `http://10.0.2.2:8080` instead. For a physical device,
use the computer's LAN IP and ensure the device and computer share a network
and that the API port is allowed through the firewall.

After changing `mobile/.env`, restart Expo so it reloads the environment.

This Compose setup is for local development; it uses the MySQL root account
for the API container and is not intended as a production deployment.
