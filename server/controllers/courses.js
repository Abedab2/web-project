const Course = require('../models/courses');

// Fixed data in memory, used only by the functions that still don't work with MySQL:
// search, by id, update and delete. Like in the lecture 6 example, they move to the database in later lessons.
const courses = [
  { id: 1, name: 'Data Structures', year: 1, popular: true },
  { id: 2, name: 'Systems Analysis & Design', year: 2, popular: false },
  { id: 3, name: 'Web Programming (Client Side)', year: 2, popular: true },
  { id: 4, name: 'Human-Computer Interaction', year: 2, popular: false },
  { id: 5, name: 'Databases', year: 2, popular: true }
];

// GET /api/courses – all the courses, from MySQL
exports.getCourses = async (req, res) => {
  try {
    const coursesFromDb = await Course.getAll();
    res.status(200).json(coursesFromDb);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/courses/popular – the most popular courses (shown on the Home page), from MySQL
exports.getPopularCourses = async (req, res) => {
  try {
    const popularCourses = await Course.getPopular();
    res.status(200).json(popularCourses);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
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

// POST /api/courses – save a new course in MySQL
exports.addCourse = async (req, res) => {
  const { name, year, popular } = req.body || {};

  // Simple checks for now; more detailed validation comes later in the course
  if (typeof name !== 'string' || !name.trim() ||
      !Number.isInteger(year) || year < 1 ||
      (popular !== undefined && typeof popular !== 'boolean')) {
    return res.status(400).json({
      message: 'Provide a nonempty name, a study year from 1 up and, if you want, popular as true or false'
    });
  }

  try {
    const course = new Course(name.trim(), year, popular === true);
    const insertedId = await course.save();
    res.status(201).json({
      message: 'Course saved successfully',
      insertedId
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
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
