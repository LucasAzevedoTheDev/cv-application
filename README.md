# CV Application

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

A CV builder made with React: fill in a form, submit it, and get a formatted CV. This project is part of [The Odin Project's](https://www.theodinproject.com/) React curriculum, focused on state and props.

[Live Demo](https://cv-application-blond-five.vercel.app)

![App screenshot](screenshot.png)

## Features

- **Three Sections:** General information, education, and practical experience.
- **Submit:** Replaces the form with the finished CV.
- **Edit:** Brings the form back with everything already filled in.
- **Responsive Layout:** Works on desktop and phone screens.

## Key Learnings

- **State:** Using `useState` to control which screen shows and to store the CV data.
- **Props:** Passing data and event handlers from `App` to `Form` and `CV`.
- **Conditional Rendering:** Switching between two components with a ternary.
- **Reading a Form:** Turning all the fields into one object with `FormData` and `Object.fromEntries`.
- **Default Values:** Refilling the inputs with `defaultValue` when editing.

## How to Run Locally

```bash
git clone https://github.com/LucasAzevedoTheDev/cv-application.git
cd cv-application
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

Developed by [Lucas Azevedo](https://github.com/LucasAzevedoTheDev)
