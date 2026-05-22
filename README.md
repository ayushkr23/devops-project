# DevOps Notes App

A simple CRUD application designed for DevOps demonstration. 
This project is built using Node.js (Express) and HTML/JS with modern glassmorphism UI.

## Features
- View, Add, and Delete notes
- RESTful API Backend
- Responsive frontend

## Local Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the App:**
   ```bash
   npm start
   ```
   The app will run on `http://localhost:3000`.

3. **Run Tests:**
   ```bash
   npm test
   ```

## DevOps Flow
This project is designed to be deployed using the following CI/CD pipeline:
1. **Developer** commits code to GitHub.
2. **Jenkins** detects the commit and triggers a build.
3. Jenkins runs `npm install` and `npm test`.
4. If tests pass, Jenkins deploys the code to an **AWS EC2 instance**.
