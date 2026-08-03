# Night OS

## Overview

Night OS is a retro-inspired personal portfolio website developed as a mini web project. It combines a pixel-art aesthetic with a simple and interactive interface, allowing visitors to explore different sections including a personal journal, music playlist, an about page, and a guestbook feature.

The project was built to strengthen frontend development skills while integrating Firebase services for authentication, database management, and hosting.

---

## Objectives

The primary objectives of this project are:

- Develop a responsive multi-page website using modern web technologies.
- Apply user interface and user experience design principles.
- Integrate Firebase services into a static web application.
- Practice organizing project files and deploying a website using Firebase Hosting.
- Create a visually distinctive portfolio inspired by retro operating system interfaces.

---

## Features

- Retro pixel-themed user interface
- Multi-page website navigation
- Personal journal section
- Music page
- About page
- "Leave a Thought" guestbook feature
- Firebase Authentication for administrator access
- Cloud Firestore database integration
- Responsive layout

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript (ES6 Modules) | Client-side functionality |
| Firebase Authentication | Administrator login |
| Cloud Firestore | Database storage |
| Firebase Hosting | Website deployment |

---

## Project Structure

```text
NightOS/
│
├── public/
│   ├── index.html
│   ├── about.html
│   ├── journal.html
│   ├── music.html
│   ├── thought.html
│   ├── admin.html
│   ├── main.css
│   ├── script.js
│   ├── firebase-config.js
│   ├── frog.gif
│   ├── ftoh.gif
│   ├── musical-notes.gif
│   └── book.gif
│
├── firebase.json
├── .firebaserc
├── .gitignore
└── README.md
```

---

## System Functionality

The application consists of several interconnected pages that provide visitors with an interactive browsing experience.

- **Home** – Main landing page and navigation interface.
- **Journal** – Displays personal journal entries.
- **Music** – Music playlist.
- **About** – Provides information about the project and its creator.
- **Leave a Thought** – Allows visitors to submit messages stored in Cloud Firestore.
- **Administrator Panel** – Enables authenticated administrators to manage submitted entries.

---

## Firebase Integration

Firebase is utilized for the following services:

- Firebase Authentication
- Cloud Firestore
- Firebase Hosting

Authentication protects administrator-only features, while Cloud Firestore stores visitor-submitted messages. Firebase Hosting is used to deploy and serve the application.

---

## Security

The project implements Firebase Authentication and Firestore Security Rules to restrict administrative operations and protect stored data. Public users are limited to the actions permitted by the configured security rules.

---


## Future Improvements

- Enhanced administrator dashboard
- Search and filtering functionality
- Theme customization
- Visitor analytics
- Improved accessibility
- Additional interactive portfolio sections

---

## Author

**Justine Cole Lim**

Bachelor of Science in Information Technology

Foundation University
