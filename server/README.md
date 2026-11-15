# StudyWith – Server

The server side of StudyWith, for the Server-side Programming course. It's built with Node.js and Express and returns JSON.

## How to run

```
cd server
npm install
node app.js
```

Then open http://localhost:3000 in the browser.

## Routes (Exercise 2)

Each entity has a route file and a controller file. The route chooses the controller function, and the controller function handles the request and returns JSON.

### Study groups – `routes/groups.js` and `controllers/groups.js`

| HTTP method | Controller function | API URL | Returns |
|-------------|---------------------|---------|---------|
| GET | `groupsController.getGroups` | `/api/groups` | An array of all the study groups |
| GET | `groupsController.getOpenGroups` | `/api/groups/open` | The study groups that still have free spots |
| GET | `groupsController.filterGroups` | `/api/groups/search?courseId=3` | The study groups of the course in the search |
| GET | `groupsController.getById` | `/api/groups/:id` | One study group, or error 404 "Group not found" |
| POST | `groupsController.addGroup` | `/api/groups` | For now: all the study groups |
| PUT | `groupsController.updateGroup` | `/api/groups/:id` | For now: all the study groups |
| DELETE | `groupsController.deleteGroup` | `/api/groups/:id` | For now: all the study groups |

### Courses – `routes/courses.js` and `controllers/courses.js`

| HTTP method | Controller function | API URL | Returns |
|-------------|---------------------|---------|---------|
| GET | `coursesController.getCourses` | `/api/courses` | An array of all the courses |
| GET | `coursesController.getPopularCourses` | `/api/courses/popular` | The most popular courses |
| GET | `coursesController.filterCourses` | `/api/courses/search?year=2` | The courses of the study year in the search |
| GET | `coursesController.getById` | `/api/courses/:id` | One course, or error 404 "Course not found" |
| POST | `coursesController.addCourse` | `/api/courses` | For now: all the courses |
| PUT | `coursesController.updateCourse` | `/api/courses/:id` | For now: all the courses |
| DELETE | `coursesController.deleteCourse` | `/api/courses/:id` | For now: all the courses |

### Other routes – `app.js`

| HTTP method | API URL | Returns |
|-------------|---------|---------|
| GET | `/` | Home page: a welcome message and the list of routes |
| Any | any other URL | Error 404: `{ "message": "Route not found" }` |

The add, update and delete functions don't change the data yet, so for now they return all the data.

The GET routes can be opened in the browser. The POST, PUT and DELETE routes can't be sent from the address bar, so they are tested with a tool such as Postman.

## Folder structure

```
server/
├── app.js              Creates the server and connects the routers
├── package.json
├── routes/
│   ├── groups.js       Study group routes
│   └── courses.js      Course routes
└── controllers/
    ├── groups.js       Study group functions and data
    └── courses.js      Course functions and data
```
