# DevConnect

A full-stack developer portfolio built with React, Vite, Node.js, Express, and MongoDB. DevConnect combines a responsive public portfolio with an API-backed admin dashboard for managing projects, skills, and contact messages.

> This repository is for local development and portfolio use. It is not deployed.

## Features

- Responsive portfolio pages for Home, About, Skills, Projects, Education, Experience, and Contact.
- Live project and skill data from the backend, with sample content shown when the API is unavailable or has no published records.
- Project cards support live-site and source-code links when those URLs are provided.
- Contact form with client- and server-side validation.
- Registration and login with bcrypt password hashing and expiring JWTs.
- Admin dashboard with portfolio statistics, project and skill management, and contact-message status updates.
- Protected profile and admin API routes, request validation, rate limits, CORS configuration, Helmet security headers, and centralized error handling.

## Screenshots

Screenshot assets have not been added to the repository yet. Capture screenshots of the desktop and mobile layouts, save them under `docs/screenshots/`, and add Markdown image references here. For example:

```md
![DevConnect home page on desktop](docs/screenshots/home-desktop.png)
![DevConnect portfolio on mobile](docs/screenshots/home-mobile.png)
![DevConnect admin dashboard](docs/screenshots/admin-dashboard.png)
```

## Technology

### Frontend

- React 18 and JavaScript
- Vite 6
- React Router DOM 7
- Axios
- Tailwind CSS 3, PostCSS, and Autoprefixer
- Lucide React icons

### Backend

- Node.js 20 or newer and Express 4
- MongoDB with Mongoose 8
- JSON Web Tokens (`jsonwebtoken`), signed with HS256
- `bcryptjs` for password hashing
- `express-validator` for request validation
- `cors`, `helmet`, and `express-rate-limit`
- dotenv for local environment configuration

## Project structure

```text
devconnect/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   ├── db.js
│   │   └── env.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── contactController.js
│   │   ├── projectController.js
│   │   ├── skillController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   ├── rateLimiters.js
│   │   └── validate.js
│   ├── models/
│   │   ├── Contact.js
│   │   ├── Project.js
│   │   ├── Skill.js
│   │   └── User.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── skillRoutes.js
│   │   └── userRoutes.js
│   ├── scripts/
│   │   └── createAdmin.js
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── asyncHandler.js
│   │   └── serializeUser.js
│   └── validators/
│       ├── adminValidators.js
│       ├── authValidators.js
│       ├── contactValidators.js
│       ├── projectValidators.js
│       ├── skillValidators.js
│       └── userValidators.js
└── frontend/
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/
        │   ├── ApiFeedback.jsx
        │   ├── Button.jsx
        │   ├── Footer.jsx
        │   ├── Navbar.jsx
        │   ├── PageIntro.jsx
        │   ├── ProjectCard.jsx
        │   ├── SectionHeading.jsx
        │   ├── SkillCard.jsx
        │   └── Timeline.jsx
        ├── data/
        │   └── portfolio.js
        ├── hooks/
        │   └── useApiResource.js
        ├── pages/
        │   ├── About.jsx
        │   ├── AdminDashboard.jsx
        │   ├── Contact.jsx
        │   ├── Education.jsx
        │   ├── Experience.jsx
        │   ├── Home.jsx
        │   ├── Login.jsx
        │   ├── NotFound.jsx
        │   ├── Projects.jsx
        │   ├── Register.jsx
        │   └── Skills.jsx
        └── services/
            ├── api.js
            └── portfolioAdapters.js
```

Generated folders such as `node_modules/` and `frontend/dist/` are omitted.

## Prerequisites

- Node.js 20 or newer and npm.
- MongoDB running locally, or a MongoDB Atlas connection URI.

## Local setup

### 1. Configure the backend

From the repository root, copy the safe template to a local environment file:

```powershell
Copy-Item backend\.env.example backend\.env
```

Edit `backend/.env` and set a unique `JWT_SECRET` of at least 32 bytes. You can generate a random value with:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Keep the generated value private and do not commit `backend/.env`. Set `MONGODB_URI` to your local MongoDB instance or Atlas URI. The checked-in example uses the local database `devconnect`.

### 2. Install backend dependencies

In a terminal from the repository root:

```powershell
cd backend
npm install
```

### 3. Create an administrator account

Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `backend/.env`, then run this once from the `backend/` directory:

```powershell
npm run create-admin
```

The script creates an admin if the email is new. If the email already belongs to a user, it promotes that account without changing its existing password. Registration through the public API always creates a regular user.

### 4. Start the backend

In a dedicated terminal from `backend/`:

```powershell
npm run dev
```

The API listens on `http://localhost:5000` by default. Check MongoDB/API status at `http://localhost:5000/api/health`.

### 5. Configure and install the frontend

In a second terminal from the repository root:

```powershell
cd frontend
npm install
```

The frontend defaults to `http://localhost:5000/api`. To override it, create `frontend/.env.local`:

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api
```

### 6. Start the frontend

In the `frontend/` terminal:

```powershell
npm run dev
```

Open `http://localhost:5173`. Keep the frontend and backend running in their separate terminals.

## Environment variables

Backend configuration is read from `backend/.env`. The names and safe defaults below match `backend/.env.example` and `backend/config/env.js`.

| Variable | Required | Description |
| --- | --- | --- |
| `NODE_ENV` | No | Runtime mode; defaults to `development`. |
| `PORT` | No | Backend port; defaults to `5000`. |
| `MONGODB_URI` | Yes | MongoDB connection string. Example: `mongodb://127.0.0.1:27017/devconnect`. |
| `FRONTEND_URL` | No | Allowed frontend origin for CORS; defaults to `http://localhost:5173`. |
| `JWT_SECRET` | Yes | Private signing secret of at least 32 bytes. Use a unique random value. |
| `JWT_EXPIRES_IN` | No | JWT lifetime; defaults to `1d`. |
| `BCRYPT_SALT_ROUNDS` | No | bcrypt work factor from 10 through 15; defaults to `12`. |
| `ADMIN_NAME` | For admin setup | Name used when the admin account is created; defaults to `Portfolio Admin`. |
| `ADMIN_EMAIL` | For admin setup | Email used by `npm run create-admin`. |
| `ADMIN_PASSWORD` | For admin setup | Password used only when that script creates a new admin; 8–72 bytes. |

The optional frontend variable is `VITE_API_BASE_URL`. It defaults in the frontend code to `http://localhost:5000/api`.

Never put real credentials in `.env.example`, documentation, source control, or screenshots. The root `.gitignore` excludes local environment files while allowing `.env.example`.

## API reference

All routes below are prefixed with `/api`. Protected routes require an `Authorization: Bearer <token>` header. Request bodies are JSON.

### Health

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Reports API status and whether MongoDB is connected. |

### Authentication

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Creates a regular user and returns a user object and JWT. Required fields: `name`, `email`, `password`. |
| `POST` | `/api/auth/login` | Public | Verifies credentials and returns a user object and JWT. Required fields: `email`, `password`. |

Login is limited to 10 attempts per 15-minute window per client. Passwords must be at least 8 characters and no more than 72 bytes.

### User profile

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/users/me` | Authenticated | Returns the profile belonging to the current token. |
| `PATCH` | `/api/users/me` | Authenticated | Updates allowed profile fields: `name`, `title`, `bio`, `location`, `avatarUrl`, and `links`. A user's role cannot be changed through this endpoint. |

### Projects

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/projects` | Public | Lists published projects. |
| `GET` | `/api/projects/:id` | Public | Gets one published project. |
| `POST` | `/api/projects` | Admin | Creates a project. |
| `PATCH` | `/api/projects/:id` | Admin | Updates a project. |
| `DELETE` | `/api/projects/:id` | Admin | Deletes a project. |

Project fields can include `title`, `description`, `techStack`, `imageUrl`, `liveUrl`, `sourceUrl`, `featured`, `published`, and `sortOrder`. Project URLs must use HTTP or HTTPS.

### Skills

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/skills` | Public | Lists visible skills. |
| `POST` | `/api/skills` | Admin | Creates a skill. |
| `PATCH` | `/api/skills/:id` | Admin | Updates a skill. |
| `DELETE` | `/api/skills/:id` | Admin | Deletes a skill. |

Skill fields can include `name`, `category`, `level`, `sortOrder`, and `visible`. Categories are `frontend`, `backend`, `database`, `tools`, and `other`.

### Contact

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/contact` | Public | Submits a contact message. Requires `name`, `email`, and `message`; `subject` is optional. |

Contact submissions are limited to 10 per hour per client.

### Admin

All admin routes require a valid JWT belonging to an account with the `admin` role.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/admin/stats` | Returns project, skill, and message counts. |
| `GET` | `/api/admin/projects` | Lists all projects, including unpublished projects. |
| `GET` | `/api/admin/skills` | Lists all skills, including hidden skills. |
| `GET` | `/api/admin/messages` | Lists contact messages. Supports `page`, `limit` (maximum 100), and `status` (`new`, `read`, or `archived`) query parameters. |
| `PATCH` | `/api/admin/messages/:id` | Updates a contact message's `status` to `new`, `read`, or `archived`. |

Validation errors return HTTP 400 with a message and field-level errors. Unauthorized requests return 401; authenticated non-admin requests to admin-only operations return 403.

## Authentication and authorization

- Registration hashes passwords with bcrypt and always assigns the `user` role.
- Login returns an expiring HS256 JWT. The frontend stores the token in browser `localStorage` and attaches it as a Bearer token to API requests.
- The backend verifies the JWT and loads the user's current role from MongoDB for protected requests.
- Project and skill writes, admin endpoints, and contact-message management require the admin role.
- Signing out removes the token from the current browser. There is no server-side token revocation endpoint; a copied JWT remains valid until it expires.

## Available npm scripts

### Frontend (`frontend/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on port 5173. |
| `npm run build` | Creates the production bundle in `frontend/dist/`. |
| `npm run preview` | Serves the production build locally for preview. |

### Backend (`backend/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the API with Node's watch mode. |
| `npm start` | Starts the API without watch mode. |
| `npm run create-admin` | Creates an admin account or promotes the configured existing account. |

There are currently no dedicated test or lint scripts in either package manifest.

## Production build check

From `frontend/`:

```powershell
npm run build
```

This only builds the frontend locally; it does not deploy the application.

## Future improvements

- Add automated frontend and backend test suites.
- Replace the admin dashboard's prompt-based project and skill forms with accessible in-page forms.
- Add profile management and public API-backed education/experience content.
- Add refresh-token or server-side JWT revocation support.
- Add admin message pagination controls and richer project filters.
- Capture and add desktop/mobile screenshots to `docs/screenshots/`.
