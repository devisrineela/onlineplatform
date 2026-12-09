# Online Learning Platform - Backend

Traditional Spring MVC application packaged as a WAR for a Servlet 4.0 compatible container (for example, Apache Tomcat 9). It uses Spring JDBC and MySQL; it does not use Spring Boot, an ORM, or JSP.

## Database setup

1. Install and start MySQL.
2. From this directory, execute `src/main/resources/schema.sql` with a MySQL account that can create a database and tables. From Windows PowerShell, for example:

   ```text
   cmd /c "mysql -u root -p < src\main\resources\schema.sql"
   ```

3. Edit `src/main/resources/database.properties` and set `jdbc.url`, `jdbc.username`, and `jdbc.password` to your local database values. Do not commit real credentials.

## Build and deploy

Install Java 11+ and Maven, then run `mvn clean package` from this directory. Copy `target/online-learning.war` into the Tomcat 9 `webapps` directory and start Tomcat. The default local API base URL is `http://localhost:8080/online-learning/api`.

The React development server at `http://localhost:5173` and `http://127.0.0.1:5173` is allowed by the MVC CORS configuration. If the frontend origin changes, update `WebConfig`.

## API examples

Register:

```http
POST /online-learning/api/users/register
Content-Type: application/json

{"name":"Sam Student","email":"sam@example.com","password":"learning123"}
```

Successful registration returns `201 Created` with `{"id":1,"name":"Sam Student","email":"sam@example.com","role":"STUDENT"}`. Passwords are stored as salted PBKDF2 hashes and are never included in responses.

List courses:

```http
GET /online-learning/api/courses
```

Enrollment:

```http
POST /online-learning/api/enrollments
Content-Type: application/json

{"userId":1,"courseId":1}
```

Successful enrollment returns `201 Created`; repeated enrollment returns `409 Conflict`. Progress uses `GET /online-learning/api/progress/{userId}` and accepts `POST /online-learning/api/progress` with `{"userId":1,"courseId":1,"completionPercentage":35}`. The completed flag is set automatically when the percentage reaches 100.
