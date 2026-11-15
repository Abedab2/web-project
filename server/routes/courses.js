const express = require('express');
const coursesController = require('../controllers/courses');
const router = express.Router();

// The route chooses which controller function handles the request
router.get('/', coursesController.getCourses);
router.get('/popular', coursesController.getPopularCourses);
router.get('/search', coursesController.filterCourses);
router.get('/:id', coursesController.getById);
router.post('/', coursesController.addCourse);
router.put('/:id', coursesController.updateCourse);
router.delete('/:id', coursesController.deleteCourse);

module.exports = router;
