# Learnly — Online Learning Platform

This solution is split into two independently runnable projects:

- `frontend/`: React JavaScript application built with Vite and standard CSS.
- `backend/`: Traditional Spring MVC WAR application using Spring JDBC and MySQL. It does not use Spring Boot, an ORM, JSP, or WebFlux.

## Requirements

- Java 11 or newer
- Maven
- Apache Tomcat 9 (Servlet 4.0 / `javax.servlet`)
- MySQL 8
- Node.js and npm for the React development server and production build

## Set up the database

Run the SQL script from the project root using an account that can create a database (the `cmd.exe` redirection is used so this also works from Windows PowerShell):

```text
cmd /c "mysql -u root -p < backend\src\main\resources\schema.sql"
```

Set the connection URL, username, and password in `backend/src/main/resources/database.properties`. The default database name is `online_learning`; change the credentials for your local MySQL installation. Do not put real credentials in source control.

## Run the backend

From `OnlineLearningPlatform/backend`, package the WAR:

```powershell
mvn clean package
```

Copy `target/online-learning.war` into the Tomcat 9 `webapps` folder and start Tomcat. The API is then available at `http://localhost:8080/online-learning/api`. For local React development, CORS permits `http://localhost:5173`.

The backend API can be configured for a different URL by setting `VITE_API_BASE_URL` when running/building the frontend (the value must end in `/api`).

## Run the frontend

In a separate terminal, from `OnlineLearningPlatform/frontend`:

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`. The frontend requires the MySQL database and backend to be running. Use `npm run build` to create the production static files in `frontend/dist`.

## API examples

Register a student:

```http
POST http://localhost:8080/online-learning/api/users/register
Content-Type: application/json

{"name":"Sam Student","email":"sam@example.com","password":"learning123"}
```

Response (`201 Created`):

```json
{"id":1,"name":"Sam Student","email":"sam@example.com","role":"STUDENT"}
```

List courses: `GET /online-learning/api/courses`. Enroll with `POST /online-learning/api/enrollments` and body `{"userId":1,"courseId":1}`. Read progress with `GET /online-learning/api/progress/1`; save it with `POST /online-learning/api/progress` and body `{"userId":1,"courseId":1,"completionPercentage":35}`. The quiz in course details reports a score and, for an enrolled student, saves that score as the course completion percentage.

The API uses `400` for invalid input, `401` for an invalid login, `404` when a requested resource is missing, and `409` for duplicate email registration or enrollment. User passwords are salted and hashed using Java PBKDF2; API responses never include password hashes.
