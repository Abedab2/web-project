# StudyWith

**Find your study group. Pass together.**

StudyWith is a web app where college students find, join and create study groups for their courses, on campus or online. It's our semester project for **Web Programming (Client Side)** and **Server-side Programming**, School of Information Systems, 2026–2027.

![User flow – Scenario 1: finding and joining a study group](docs/user-flow/scenario-1-flow.png)

## Team

| Name | GitHub |
|------|--------|
| Abed Abuata | [Abedab2](https://github.com/Abedab2) |
| Mohamad Rayan | [mohdrayan293](https://github.com/mohdrayan293) |
| Tal Adar | [Tal adar](https://github.com/tal576)|
| Maayan Ohayon | [maayan ohayon](https://github.com/maayan-svg)|

## Exercise 1 – Project approval

- **Submission document:** [docs/Exercise1-Project-Approval.docx](docs/Exercise1-Project-Approval.docx), with the system description, persona, scenarios, user flows and wireframes
- **Wireframes:** [docs/wireframes](docs/wireframes), one for each of the five screens
- **User flows:** [docs/user-flow](docs/user-flow), one diagram per scenario

### The five screens

| # | Screen | Purpose |
|---|--------|---------|
| 1 | Home | Quick search by course, this week's groups, call to create a group |
| 2 | Find Groups | Filter and browse all study groups |
| 3 | Group Details | Agenda, time, place and free spots; join with one click |
| 4 | Create Group | The main form (11 fields with validation), saved through the course API |
| 5 | My Groups | Sessions you joined and groups you created |

## Exercise 3 – Component diagrams

Before writing the React code, we divided every screen into components and drew a component tree for it.

- **Component diagrams:** [docs/component-diagrams](docs/component-diagrams). For each of the five screens there are two pictures: the screen divided into components (`-areas.png`) and its component tree with the props (`-tree.png`)
- **Presentation:** [docs/StudyWith-Component-Diagrams.pptx](docs/StudyWith-Component-Diagrams.pptx)

![The component tree of the whole app](docs/component-diagrams/00-app-tree.png)

## Server side

The server is in [server/](server): Node.js and Express, returning JSON. The routes table and how to run it are in [server/README.md](server/README.md).

## Project structure

```
web-project/
├── docs/
│   ├── Exercise1-Project-Approval.docx   Exercise 1 submission
│   ├── wireframes/                       Wireframes of the five screens
│   ├── user-flow/                        User flow diagrams
│   ├── component-diagrams/               Component diagrams of the five screens
│   └── StudyWith-Component-Diagrams.pptx Presentation of the component diagrams
├── server/                               Node.js + Express server
└── README.md
```

The React app (React + Tailwind CSS) will be added to this repository after Exercise 1.

## Milestones

- [ ] **Exercise 1 – Project approval:** system description, persona, two scenarios, user flows and wireframes for all five screens
- [ ] **React implementation:** five screens, the Create Group form saved through the course API, filterable group list, responsive layout
- [ ] **Final submission**

