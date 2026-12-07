// The SQL commands for the study groups are in the Model
const db = require('../util/database');

module.exports = class Group {
  constructor(title, courseId, organizer, date, startTime, endTime, meetingType, location, level, maxMembers) {
    this.title = title;
    this.courseId = courseId;
    this.organizer = organizer;
    this.date = date;
    this.startTime = startTime;
    this.endTime = endTime;
    this.meetingType = meetingType;
    this.location = location;
    this.level = level;
    this.maxMembers = maxMembers;
    this.membersCount = 1; // the organizer is the first member
  }

  // Get all the study groups saved in MySQL
  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM study_groups');
    return rows;
  }

  // Get only the study groups that still have free spots
  static async getOpen() {
    const [rows] = await db.execute('SELECT * FROM study_groups WHERE membersCount < maxMembers');
    return rows;
  }

  // Save a new study group. The '?' placeholders keep the values out of the SQL text.
  async save() {
    const [result] = await db.execute(
      'INSERT INTO study_groups (title, courseId, organizer, date, startTime, endTime, meetingType, location, level, maxMembers, membersCount) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [this.title, this.courseId, this.organizer, this.date, this.startTime, this.endTime,
        this.meetingType, this.location, this.level, this.maxMembers, this.membersCount]
    );
    return result.insertId;
  }
};
