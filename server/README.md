CampusOrbit
Your Campus. Your Community. Your Orbit.

CampusOrbit is a full-stack student community platform built to help students connect beyond the classroom. Students can discover interest-based communities, share posts, discuss ideas, find project teammates, and explore opportunities. Administrators can manage students, communities, and content through a dedicated dashboard.

Repository: https://github.com/ppuramanandini/CampusOrbit
Project Overview
CampusOrbit brings student conversations and collaboration into one place. Instead of keeping discussions, project requests, and campus updates scattered across different platforms, students can participate in focused communities and share information with people who have similar interests.

The platform has two main roles:
- Students — explore communities, join discussions, publish posts, vote, comment, and manage their profiles.
- Administrators — oversee platform activity, manage student accounts, create communities, and moderate posts.
Key Features
Student Features
- Authentication: Register and sign in with role-based access.
- Home Feed: Browse posts with latest and top sorting, pagination, and compact or card views.
- Discover Communities: Explore communities, view details, and join or leave them.
- Posts: Create posts with a title, content, and optional image URL.
- Voting and Discussions: Upvote or downvote posts and participate through comments.
- Post Management: Delete your own posts.
- Search: Search for posts and communities.
- Profile and Settings: Edit profile information and change passwords.
- Appearance: Responsive layout with light, dark, and system themes.
Admin Features
- Dashboard: View student, community, post, and comment totals.
- Analytics: Review activity and student-growth charts with 7-, 30-, and 90-day filters.
- Student Management: View student accounts and block or unblock users.
- Post Moderation: Search, filter, paginate, and moderate posts.
- Community Management: Create, edit, and delete communities.
- Admin Settings: Manage account settings.

Technology Stack
Area	               Technologies
Frontend	         React, Vite, Tailwind CSS v4
Backend              Node.js, Express
Database	         MongoDB, Mongoose
Authentication	     JSON Web Tokens (JWT), bcryptjs
Development tools	 npm, Vite, Nodemon, ESLint


Application Architecture

The React frontend communicates with the Express REST API. The backend validates requests, applies authentication and role-based authorization, runs application logic in controllers, and reads or writes data through Mongoose models in MongoDB.
```mermaid
flowchart TD
    A[Student or Admin] --> B[React + Vite Frontend]
    B -->|HTTP requests| C[Express REST API]
    C --> D[Authentication Middleware]
    D --> E[Routes and Controllers]
    E --> F[Mongoose Models]
    F --> G[(MongoDB)]
```
Project Structure
CampusOrbit/
│
├── client/                         # React frontend
│   ├── public/                     # Static files and public assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/              # Admin cards, modals and analytics
│   │   │   ├── common/             # Shared buttons, inputs and loaders
│   │   │   ├── communities/        # Community UI components
│   │   │   ├── layout/              # Student and admin layouts/navigation
│   │   │   ├── posts/               # Post cards, comments and post modal
│   │   │   └── ui/                  # Reusable UI and chart components
│   │   ├── context/                 # Authentication and theme context
│   │   ├── data/                    # Demo/mock data
│   │   ├── lib/                     # Axios setup and frontend utilities
│   │   ├── pages/
│   │   │   ├── auth/                # Login, registration and route guards
│   │   │   ├── student/              # Feed, communities, posts and profile
│   │   │   └── admin/                # Dashboard and management pages
│   │   ├── services/                # Frontend API service functions
│   │   ├── App.jsx                  # Application routes
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css                # Global styles
│   └── package.json
│
├── server/                          # Node.js and Express backend
│   ├── config/                      # MongoDB connection
│   ├── controllers/                 # Authentication and feature logic
│   ├── middleware/                  # JWT and role authorization
│   ├── models/                      # User, Community, Post and Comment
│   ├── routes/                      # REST API route definitions
│   ├── scripts/                     # Admin setup and demo seed scripts
│   ├── server.js                    # Express app and API registration
│   └── package.json
│
└── README.md
Getting Started
Prerequisites
Install the following before running the project:
- Node.js and npm
- MongoDB locally, or a MongoDB Atlas database
- Git
1. Clone the repository
git clone https://github.com/ppuramanandini/CampusOrbit.git
cd CampusOrbit
2. Install and configure the backend
cd server
npm install
Create a .env file inside the server directory:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
Generate a secure JWT secret with:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
Start the backend development server:
npm run dev
The backend runs on http://localhost:5000 by default.
3. Install and configure the frontend
Open a second terminal from the project root:
cd client
npm install
Create a .env file inside the client directory:
VITE_API_URL=http://localhost:5000/api
Start the frontend:
npm run dev
Open http://localhost:5173 in your browser and register a student account.
Admin Account Setup
Public registration is intended for student accounts. To grant administrator access, first register the account normally. Then run the one-time promotion script from the server directory:
npm run create-admin -- --email registered-email@example.com
Replace the example email with the email address of the account you registered in the same database configured by MONGO_URI.

After the script confirms the role change:
1. Sign out of CampusOrbit.
2. Sign in again using the same account.
3. Open the admin dashboard at http://localhost:5173/admin.
The admin API routes are protected by authentication and administrator-role middleware. Keep the admin setup script and database credentials private.
Main API Routes
All API routes are prefixed with /api. Protected routes require a valid Bearer token. Admin routes also require the administrator role.
Method	Endpoint	Description
GET	/health	API health check
POST	/auth/register	Register a student
POST	/auth/login	Sign in
GET	/auth/me	Get the current account
GET	/communities	List communities
GET	/communities/:id	Get community details
POST	/communities/:id/join	Join or leave a community
GET	/posts	Get the feed with sorting and pagination
POST	/posts	Create a post
GET	/posts/:id	Get post details
DELETE	/posts/:id	Delete an owned post or moderate as admin
PATCH	/posts/:id/vote	Set a post vote
GET, POST	/posts/:id/comments	List or create comments
PATCH	/profile	Update profile
PATCH	/profile/password	Change password
GET	/search?q=keyword	Search posts and communities
GET	/admin/stats	Get dashboard totals
GET	/admin/analytics?days=7	Get activity analytics
GET	/admin/users	List student accounts
PATCH	/admin/users/:id/block	Block or unblock a student
GET	/admin/posts	Get posts for moderation
POST	/admin/communities	Create a community
PATCH, DELETE	/admin/communities/:id	Update or delete a community


Database Models
CampusOrbit uses MongoDB collections represented by Mongoose models:
- User: Stores name, username, email, password hash, avatar, role, and blocked status.
- Community: Stores community name, slug, description, icon, members, and creator.
- Post: Stores title, content, optional image URL, author, community, and vote data.
- Comment: Stores the related post, author, and comment content.
Models use timestamps, and relationships are stored using MongoDB ObjectIds.
Security
- Passwords are hashed using bcryptjs.
- Authentication uses expiring JWTs.
- Protected routes enforce authentication and role checks.
- Backend checks enforce account status and post ownership.
- Admin endpoints require administrator authorization.
- Environment variables are used for database credentials and JWT secrets.
Never commit .env files, database connection strings, JWT secrets, or passwords to GitHub. Use a separate database for development and testing.
Deployment
The project can be deployed with a separate frontend and backend:
- Frontend: Deploy the client directory to Vercel. Use client as the project root and dist as the build output. Configure VITE_API_URL with the deployed API URL.
- Backend: Deploy the server directory to Render. Use npm install as the build command and npm start as the start command.
- Database: Use MongoDB Atlas or another reachable MongoDB deployment.
- Environment: Configure MONGO_URI, JWT_SECRET, CLIENT_URL, NODE_ENV, and any host-required port setting in the backend hosting environment.
After deployment, test the frontend, sign-in flow, protected routes, and the backend /api/health endpoint. Add the confirmed live URLs to this README when deployment is complete.
Current Limitations
- Authentication is currently held in memory; a page reload requires signing in again. Refresh tokens and token revocation are possible future improvements.
- Admin pagination is client-side.
- Post images are added using image URLs rather than file uploads.
- Comments are flat; nested replies and notifications are future improvements.
- Analytics are based on existing records rather than an immutable audit log.
- Dialog focus management and automated test coverage can be improved.
Author
ppuramanandini · GitHub Profile
License
No license has been specified yet. Add a license file if you intend to define permissions for reuse and distribution.