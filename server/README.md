# StudyWith – Server

The server side of StudyWith, for the Server-side Programming course. It's built with Node.js, Express and MySQL, and returns JSON.

## How to run

1. In MySQL Workbench, run `sql/setup.sql` once. It creates the `studywith` database with the tables `courses` and `study_groups`, and adds sample data.
2. Copy `.env.example` to a new file named `.env`, and write your MySQL password in `DB_PASSWORD`. Don't upload `.env` to GitHub.
3. In the `server` folder, run:

   ```
   npm install
   node app.js
   ```

4. Open http://localhost:3000 in the browser. To send POST requests, import `postman/StudyWith.postman_collection.json` into Postman.

## Routes (Exercise 3)

Each entity has a route file, a controller file and a model file. The route chooses the controller function, the controller handles the request, and the model runs the SQL.

### Study groups – `routes/groups.js`, `controllers/groups.js`, `models/groups.js`

| HTTP method | Model function | Controller function | API URL | Returns |
|-------------|----------------|---------------------|---------|---------|
| GET | `Group.getAll` | `groupsController.getGroups` | `/api/groups` | All the study groups, from MySQL |
| GET | `Group.getOpen` | `groupsController.getOpenGroups` | `/api/groups/open` | The study groups with free spots, from MySQL |
| POST | `Group.save` | `groupsController.addGroup` | `/api/groups` | Saves a study group in MySQL: `201` with `insertedId`, or `400` if a field is missing |
| GET | – | `groupsController.filterGroups` | `/api/groups/search?courseId=3` | The study groups of one course (sample data in the code) |
| GET | – | `groupsController.getById` | `/api/groups/:id` | One study group (sample data in the code), or `404` |
| PUT | – | `groupsController.updateGroup` | `/api/groups/:id` | For now: all the sample study groups |
| DELETE | – | `groupsController.deleteGroup` | `/api/groups/:id` | For now: all the sample study groups |

### Courses – `routes/courses.js`, `controllers/courses.js`, `models/courses.js`

| HTTP method | Model function | Controller function | API URL | Returns |
|-------------|----------------|---------------------|---------|---------|
| GET | `Course.getAll` | `coursesController.getCourses` | `/api/courses` | All the courses, from MySQL |
| GET | `Course.getPopular` | `coursesController.getPopularCourses` | `/api/courses/popular` | The most popular courses, from MySQL |
| POST | `Course.save` | `coursesController.addCourse` | `/api/courses` | Saves a course in MySQL: `201` with `insertedId`, or `400` if a field is missing |
| GET | – | `coursesController.filterCourses` | `/api/courses/search?year=2` | The courses of one study year (sample data in the code) |
| GET | – | `coursesController.getById` | `/api/courses/:id` | One course (sample data in the code), or `404` |
| PUT | – | `coursesController.updateCourse` | `/api/courses/:id` | For now: all the sample courses |
| DELETE | – | `coursesController.deleteCourse` | `/api/courses/:id` | For now: all the sample courses |

### Other routes – `app.js`

| HTTP method | API URL | Returns |
|-------------|---------|---------|
| GET | `/` | Home page: a welcome message and the list of routes |
| Any | any other URL | Error 404: `{ "message": "Route not found" }` |

If MySQL can't be reached, the database routes return error 500: `{ "message": "Database error" }`.

Like in the lecture 6 example, the routes that search by a parameter (`/search` and `/:id`) and the update and delete routes still use the sample data in the controllers. They move to the database in the next lessons.

## Folder structure

```
server/
├── app.js              Creates the server and connects the routers
├── package.json
├── .env.example        The MySQL connection settings (copy to .env)
├── routes/             groups.js, courses.js – which function handles each request
├── controllers/        groups.js, courses.js – handle the requests and answer in JSON
├── models/             groups.js, courses.js – the SQL commands
├── util/database.js    The connection to MySQL
├── sql/setup.sql       Creates the database and adds sample data
└── postman/            Ready-made requests for Postman
```
