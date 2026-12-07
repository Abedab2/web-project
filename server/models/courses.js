// The SQL commands for the courses are in the Model
const db = require('../util/database');

module.exports = class Course {
  constructor(name, year, popular) {
    this.name = name;
    this.year = year;
    this.popular = popular;
  }

  // Get all the courses saved in MySQL
  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM courses');
    return rows;
  }

  // Get only the popular courses
  static async getPopular() {
    const [rows] = await db.execute('SELECT * FROM courses WHERE popular = TRUE');
    return rows;
  }

  // Save a new course. The '?' placeholders keep the values out of the SQL text.
  async save() {
    const [result] = await db.execute(
      'INSERT INTO courses (name, year, popular) VALUES (?, ?, ?)',
      [this.name, this.year, this.popular]
    );
    return result.insertId;
  }
};
