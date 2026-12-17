# Quiz App

A full-stack quiz application built with **React, Node.js, Express, and MongoDB**. Users can take quizzes, track their results, and manage their accounts, while administrators can manage questions and monitor application statistics.

## Features

### User Features

- User registration and login.
- Secure authentication using JWT.
- Update account information and profile photo.
- Change password and reset forgotten password.
- Browse questions by category and difficulty.
- Take quizzes with a timer.
- Submit answers and view quiz results.
- Review previous quiz attempts and answers.

### Admin Features

- Admin dashboard with application statistics.
- View total users, questions, and completed quizzes.
- View average quiz scores.
- Monitor monthly quiz activity.
- Add, edit, and delete questions.
- Search and filter questions by category and difficulty.

## Technologies Used

### Frontend

- React
- JavaScript (ES6+)
- React Router
- Axios
- CSS3
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- Multer
- Nodemailer
- Helmet

## Project Structure

```text
quiz-app/
├── Back-end/
│   ├── controller/
│   ├── data/
│   ├── models/
│   ├── public/
│   ├── routers/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── Front-end/
│   ├── src/
│   ├── index.html
│   └── package.json
|── Screenshots
│
└── readme.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database

### 1. Clone the repository

```bash
git clone https://github.com/MOSTAFA-GOHR/quiz-app.git
cd quiz-app
```

### 2. Backend Setup

```bash
cd Back-end
npm install
```

Create a `config.env` file containing the required environment variables, such as your MongoDB connection string, JWT configuration, and email service credentials.

Start the backend development server:

```bash
npm run start
```

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd Front-end
npm install
```

Configure the frontend API base URL to point to your backend.

Start the frontend development server:

```bash
npm run dev
```

### 4. Build the Frontend

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Available Scripts

### Frontend

| Command           | Description                   |
| ----------------- | ----------------------------- |
| `npm run dev`     | Start Vite development server |
| `npm run build`   | Build the frontend            |
| `npm run lint`    | Run ESLint                    |
| `npm run preview` | Preview the production build  |

### Backend

| Command              | Description                      |
| -------------------- | -------------------------------- |
| `npm run start`      | Start backend using Nodemon      |
| `npm run start:prod` | Start with `NODE_ENV=production` |
| `npm run debug`      | Start backend with ndb           |

## Screenshots

Screenshots of the application will be added here.

## Future Improvements

- Deploy the application.
- Improve the user experience and interface.
- Add more dashboard analytics.

## Author

**Mostafa Gohr**

GitHub: [MOSTAFA-GOHR](https://github.com/MOSTAFA-GOHR)

---

If you find this project useful, feel free to explore the repository and share your feedback.
