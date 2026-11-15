// Fixed data in memory for now; in later lessons it will come from MySQL
const courses = [
  { id: 1, name: 'Data Structures', year: 1, popular: true },
  { id: 2, name: 'Systems Analysis & Design', year: 2, popular: false },
  { id: 3, name: 'Web Programming (Client Side)', year: 2, popular: true },
  { id: 4, name: 'Human-Computer Interaction', year: 2, popular: false },
  { id: 5, name: 'Databases', year: 2, popular: true }
];

// GET /api/courses – all the courses
exports.getCourses = (req, res) => {
  res.json(courses);
};

// GET /api/courses/popular – the most popular courses (shown on the Home page)
exports.getPopularCourses = (req, res) => {
  const popularCourses = courses.filter((c) => c.popular);
  res.json(popularCourses);
};

// GET /api/courses/search?year=2 – search the courses of one study year
exports.filterCourses = (req, res) => {
  const year = req.query.year;
  if (!year) {
    return res.json(courses);
  }
  const filtered = courses.filter((c) => c.year === Number(year));
  res.json(filtered);
};

// GET /api/courses/:id – one course
exports.getById = (req, res) => {
  const id = Number(req.params.id);
  const course = courses.find((c) => c.id === id);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.json(course);
};

// POST /api/courses – add a course
// Nothing is saved yet, so for now it returns all the courses
exports.addCourse = (req, res) => {
  res.json(courses);
};

// PUT /api/courses/:id – update a course
// Nothing is updated yet, so for now it returns all the courses
exports.updateCourse = (req, res) => {
  res.json(courses);
};

// DELETE /api/courses/:id – delete a course
// Nothing is deleted yet, so for now it returns all the courses
exports.deleteCourse = (req, res) => {
  res.json(courses);
};
