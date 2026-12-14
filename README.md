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
  public/
    .htaccess       React Router configuration
  src/
    components/     Reusable navigation, cards and route protection
    pages/          Application pages
    styles/         CSS styles
    utils/          GitHub and PHP API helpers
    App.jsx         Routes and shared state
    main.jsx        React entry point
  .gitignore
  index.html
  package.json
  package-lock.json
  vite.config.js
  README.md
```

## Local Installation (Windows)

1. Install Node.js compatible with Vite 8 (20.19+ or 22.12+ on supported release lines), npm and XAMPP.
2. Open the project folder containing `package.json` in VS Code.
3. Start Apache and MySQL in XAMPP.
4. Copy the `backend` folder to
   `C:\xampp\htdocs\student-skill-builder\backend\`.
   Do not copy the hosting-specific `db.local.php` file.
5. Open `http://localhost/phpmyadmin/` and import `backend/database.sql` if the `skill_builder` database does not already exist. Keep existing data when updating.
6. Run `npm ci` if a package lock is available; otherwise run `npm install`. Then run `npm run dev`.
7. Open the URL printed by Vite (usually `http://localhost:5173/`).

The Vite proxy forwards `/api/` requests to Apache on port 80. If Apache uses a different port, adjust `vite.config.js`. After changing PHP files, update their copy in XAMPP as well.

## Usage

1. Open Explore Projects to search for GitHub projects and use the available filters.
2. Open any project on GitHub to explore its details and source code.
3. Create a test account and log in to save projects.
4. Open Saved Projects to view or remove saved projects.
5. Open My Profile to update your name and view the saved-project count.
6. Log out to end the session.

## Build and Deployment

The application is hosted on InfinityFree, which supports
PHP and MySQL.

To deploy the application:

1. Run `npm run build` to generate the `dist` folder.
2. Create a MySQL database using the hosting control panel.
3. Execute the table definitions from `backend/database.sql`
   in the hosting database, excluding the `CREATE DATABASE`
   and `USE` statements.
4. Copy `backend/db.example.php` to `backend/db.local.php`
   and configure the hosting database credentials.
5. Upload the contents of `dist` to the `htdocs` directory.
6. Upload the required PHP files and database configuration
   to the `htdocs/backend` directory.
7. Use the `.htaccess` file to support React Router routes.

During local development, API requests use the Vite proxy.
In production, requests are sent directly to the PHP backend.

Database credentials must never be committed to GitHub.

## Security and Limitations

Passwords are hashed with PHP password functions. Prepared statements and session-based authorization restrict access to account data. Local XAMPP defaults are for development only. Public deployment still requires appropriate HTTPS, request protections, rate limiting and testing. Use test credentials, not personal passwords.

## Team Members

- Somaya Alghamdi
- Jana Bawaked
- Raghad Ghamri
- Wjood Alammari

## Live Demo

The application is deployed on InfinityFree.

[Student Skill Builder](https://student-skill-builder.infinityfree.me/)