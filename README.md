# Student Skill Builder

CPIT405 group project | King Abdulaziz University

## Project Overview

Student Skill Builder helps university students discover public programming repositories, organize projects they want to practice, and connect classroom knowledge with practical experience.

## Main Features

- Registration, login, logout and session-based authentication.
- Personalized home page and editable profile name.
- Repository search by optional keyword and programming language.
- Sorting by relevance, stars or recent updates, and an optional beginner-friendly topic filter.
- Personal saved-project collection stored in MariaDB.
- Protected account pages, responsive layouts and loading/error feedback.

## Technologies

React, React Router, JavaScript, HTML, CSS, Vite, PHP, PDO, MariaDB and the GitHub REST API.

## API Integration

The application uses `fetch()` and `async/await` to query `https://api.github.com/search/repositories`. Each search requests up to 24 repositories. Public requests do not require a token but are subject to GitHub rate limits. Beginner-friendly results use a GitHub topic, not an independently verified difficulty rating.

## Project Structure

```text
student-skill-builder/
  backend/          PHP endpoints, database schema and configuration example
  src/
    components/     Reusable navigation, cards and route protection
    pages/          Application pages
    styles/         CSS styles
    utils/          GitHub and PHP API helpers
    App.jsx         Routes and shared state
    main.jsx        React entry point
  index.html
  package.json
  vite.config.js
  README.md
```

## Local Installation (Windows)

1. Install Node.js compatible with Vite 8 (20.19+ or 22.12+ on supported release lines), npm and XAMPP.
2. Open the project folder containing `package.json` in VS Code.
3. Start Apache and MySQL in XAMPP.
4. Copy the `backend` folder to `C:\xampp\htdocs\student-skill-builder\backend`.
5. Open `http://localhost/phpmyadmin/` and import `backend/database.sql` if the `skill_builder` database does not already exist. Keep existing data when updating.
6. Run `npm ci` if a package lock is available; otherwise run `npm install`. Then run `npm run dev`.
7. Open the URL printed by Vite (usually `http://localhost:5173/`).

The Vite proxy forwards `/api/` requests to Apache on port 80. If Apache uses a different port, adjust `vite.config.js`. After changing PHP files, update their copy in XAMPP as well.

## Usage

Explore repositories as a guest. Create a test account and log in to save or remove projects. Open My Profile to update your name and see the saved-project count. Log out to end the session.

## Build and Deployment

Run `npm run build` to generate `dist/`. A live deployment requires PHP and MariaDB/MySQL hosting, HTTPS, routing `/api/` to the PHP endpoints and SPA fallback routing for React Router. The Vite development proxy is not included in the production build. Copy `backend/db.example.php` to `backend/db.local.php` and configure the hosting database; never commit real credentials. On shared hosting, create the database in the hosting panel and import the table definitions into it rather than assuming permission to create databases with SQL.

## Security and Limitations

Passwords are hashed with PHP password functions. Prepared statements and session-based authorization restrict access to account data. Local XAMPP defaults are for development only. Public deployment still requires appropriate HTTPS, request protections, rate limiting and testing. Use test credentials, not personal passwords.

## Team Members

- Somaya Alghamdi
- Jana Bawaked
- Raghad Ghamri
- Wjood Alammari

## Live Demo

The public URL will be added after deployment and verification.
