-- Run once in MySQL Workbench (on your computer or on the college server) before starting the server.
CREATE DATABASE IF NOT EXISTS studywith;
USE studywith;

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  year INT NOT NULL,
  popular BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS study_groups (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  courseId INT NOT NULL,
  organizer VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  startTime TIME NOT NULL,
  endTime TIME NOT NULL,
  meetingType VARCHAR(20) NOT NULL,
  location VARCHAR(150) NOT NULL,
  level VARCHAR(30) NOT NULL,
  maxMembers INT NOT NULL,
  membersCount INT NOT NULL DEFAULT 1,
  FOREIGN KEY (courseId) REFERENCES courses(id)
);

-- Sample data: the same courses and study groups as in Exercises 1 and 2
INSERT INTO courses (name, year, popular) VALUES
  ('Data Structures', 1, TRUE),
  ('Systems Analysis & Design', 2, FALSE),
  ('Web Programming (Client Side)', 2, TRUE),
  ('Human-Computer Interaction', 2, FALSE),
  ('Databases', 2, TRUE);

INSERT INTO study_groups (title, courseId, organizer, date, startTime, endTime, meetingType, location, level, maxMembers, membersCount) VALUES
  ('Trees & heaps from scratch', 1, 'Lina Haddad', '2026-11-08', '18:00', '20:00', 'On campus', 'Building B, room 204', 'Getting started', 6, 5),
  ('Use cases & UML diagrams', 2, 'Daniel Mizrahi', '2026-11-09', '20:00', '21:30', 'Online', 'Google Meet', 'Reviewing', 8, 2),
  ('React hooks – past exam questions', 3, 'Noa Levi', '2026-11-10', '19:00', '21:00', 'Online', 'Zoom', 'Exam practice', 6, 4),
  ('CSS Flexbox & Grid workshop', 3, 'Adam Nasser', '2026-11-11', '16:00', '18:00', 'On campus', 'Building A, lab 3', 'Getting started', 8, 3),
  ('Nielsen''s heuristics – practice', 4, 'Shira Katz', '2026-11-11', '18:00', '19:30', 'Online', 'Zoom', 'Exam practice', 6, 6),
  ('SQL joins & subqueries', 5, 'Omer Ben-David', '2026-11-12', '17:30', '19:30', 'On campus', 'Library, group room 2', 'Reviewing', 5, 3);

-- Run after sending a POST request to check that the data was saved:
SELECT * FROM courses;
SELECT * FROM study_groups;
