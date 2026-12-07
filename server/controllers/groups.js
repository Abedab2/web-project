const Group = require('../models/groups');

// Fixed data in memory, used only by the functions that still don't work with MySQL:
// search, by id, update and delete. Like in the lecture 6 example, they move to the database in later lessons.
const groups = [
  { id: 1, title: 'Trees & heaps from scratch', courseId: 1, organizer: 'Lina Haddad', date: '2026-11-08', startTime: '18:00', endTime: '20:00', meetingType: 'On campus', location: 'Building B, room 204', level: 'Getting started', maxMembers: 6, membersCount: 5 },
  { id: 2, title: 'Use cases & UML diagrams', courseId: 2, organizer: 'Daniel Mizrahi', date: '2026-11-09', startTime: '20:00', endTime: '21:30', meetingType: 'Online', location: 'Google Meet', level: 'Reviewing', maxMembers: 8, membersCount: 2 },
  { id: 3, title: 'React hooks – past exam questions', courseId: 3, organizer: 'Noa Levi', date: '2026-11-10', startTime: '19:00', endTime: '21:00', meetingType: 'Online', location: 'Zoom', level: 'Exam practice', maxMembers: 6, membersCount: 4 },
  { id: 4, title: 'CSS Flexbox & Grid workshop', courseId: 3, organizer: 'Adam Nasser', date: '2026-11-11', startTime: '16:00', endTime: '18:00', meetingType: 'On campus', location: 'Building A, lab 3', level: 'Getting started', maxMembers: 8, membersCount: 3 },
  { id: 5, title: "Nielsen's heuristics – practice", courseId: 4, organizer: 'Shira Katz', date: '2026-11-11', startTime: '18:00', endTime: '19:30', meetingType: 'Online', location: 'Zoom', level: 'Exam practice', maxMembers: 6, membersCount: 6 },
  { id: 6, title: 'SQL joins & subqueries', courseId: 5, organizer: 'Omer Ben-David', date: '2026-11-12', startTime: '17:30', endTime: '19:30', meetingType: 'On campus', location: 'Library, group room 2', level: 'Reviewing', maxMembers: 5, membersCount: 3 }
];

// True when the value is text that isn't empty
const isText = (value) => typeof value === 'string' && value.trim() !== '';

// GET /api/groups – all the study groups, from MySQL
exports.getGroups = async (req, res) => {
  try {
    const groupsFromDb = await Group.getAll();
    res.status(200).json(groupsFromDb);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/groups/open – the study groups that still have free spots, from MySQL
exports.getOpenGroups = async (req, res) => {
  try {
    const openGroups = await Group.getOpen();
    res.status(200).json(openGroups);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/groups/search?courseId=3 – search the study groups of one course
exports.filterGroups = (req, res) => {
  const courseId = req.query.courseId;
  if (!courseId) {
    return res.json(groups);
  }
  const filtered = groups.filter((g) => g.courseId === Number(courseId));
  res.json(filtered);
};

// GET /api/groups/:id – one study group
exports.getById = (req, res) => {
  const id = Number(req.params.id);
  const group = groups.find((g) => g.id === id);
  if (!group) {
    return res.status(404).json({ message: 'Group not found' });
  }
  res.json(group);
};

// POST /api/groups – save a new study group in MySQL
exports.addGroup = async (req, res) => {
  const { title, courseId, organizer, date, startTime, endTime, meetingType, location, level, maxMembers } = req.body || {};

  // Simple checks for now; more detailed validation comes later in the course
  if (!isText(title) || !isText(organizer) || !isText(date) || !isText(startTime) || !isText(endTime) ||
      !isText(meetingType) || !isText(location) || !isText(level) ||
      !Number.isInteger(courseId) || courseId < 1 ||
      !Number.isInteger(maxMembers) || maxMembers < 2 || maxMembers > 10) {
    return res.status(400).json({
      message: 'Fill in title, courseId, organizer, date, startTime, endTime, meetingType, location, level and maxMembers (between 2 and 10)'
    });
  }

  try {
    const group = new Group(title.trim(), courseId, organizer.trim(), date, startTime, endTime,
      meetingType.trim(), location.trim(), level.trim(), maxMembers);
    const insertedId = await group.save();
    res.status(201).json({
      message: 'Group saved successfully',
      insertedId
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// PUT /api/groups/:id – update a study group
// Nothing is updated yet, so for now it returns all the study groups
exports.updateGroup = (req, res) => {
  res.json(groups);
};

// DELETE /api/groups/:id – delete a study group
// Nothing is deleted yet, so for now it returns all the study groups
exports.deleteGroup = (req, res) => {
  res.json(groups);
};
