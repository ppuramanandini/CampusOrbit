
CampusOrbit — Student Community Platform
Your Campus. Your Community. Your Orbit.

CampusOrbit is a Reddit-inspired, full-stack student community platform where students can connect, join interest-based communities, share posts, collaborate on projects, discover opportunities, and participate in discussions. Administrators manage student accounts, communities, and content through a dedicated dashboard.
Repository
- GitHub: https://github.com/ppuramanandini/CampusOrbit
Deployment links will be added here after the CampusOrbit frontend and backend are deployed.

Features
For students
- Register, sign in, and access role-based features.
- Browse the home feed with latest/top sorting and pagination.
- Switch between compact and card feed views.
- Discover communities and join or leave them.
- Create posts with optional image URLs.
- Upvote, downvote, comment on, and delete your own posts.
- Search posts and communities.
- Edit profile details and change passwords.
- Use responsive navigation and light, dark, or system themes.
For administrators
- View dashboard totals for students, communities, posts, and comments.
- View activity and student-growth analytics with 7-, 30-, and 90-day filters.
- Block and unblock student accounts.
- Search, filter, paginate, and moderate posts.
- Create, edit, and delete communities.
- Manage account settings.
Technology stack
Layer	Technologies
Frontend	React, Vite, Tailwind CSS v4, React Router, Axios
UI	Lucide React, Phosphor Icons, Geist, Motion, Recharts, NumberFlow, React Hot Toast
Backend	Node.js, Express
Database	MongoDB, Mongoose
Authentication	JWT, bcryptjs
Deployment targets	Vercel (frontend), Render (backend)
Architecture
```mermaid
flowchart LR
  A[React frontend] -->|Axios REST requests / Bearer JWT| B[Express API]
  B --> C[Authentication and authorization middleware]
  C --> D[Controllers]
  D --> E[Mongoose models]
  E --> F[(MongoDB)]
```
Project structure
CampusOrbit/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── lib/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── student/
│   │   │   └── admin/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   │   ├── createAdmin.js
│   │   └── seed.js
│   ├── server.js
│   └── package.json
└── README.md
Getting started
Prerequisites
- Node.js compatible with the project dependencies
- npm
- MongoDB running locally or a MongoDB Atlas database
Use a separate database for development and testing.
1. Clone the repository
git clone https://github.com/ppuramanandini/CampusOrbit.git
cd CampusOrbit
2. Set up the backend
cd server
npm install
Create a server/.env file:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
Generate a secure JWT secret:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
Start the backend:
npm run dev
The API runs at http://localhost:5000 by default.
3. Set up the frontend
Open a second terminal from the project root:
cd client
npm install
Create a client/.env file:
VITE_API_URL=http://localhost:5000/api
Start the frontend:
npm run dev
Open http://localhost:5173 in your browser and register a student account.
Admin account setup
Public registration creates student accounts only. To grant administrator access, first register the account normally, then run the one-time promotion script from the server directory.
npm run create-admin -- --email registered-user@example.com
Replace the example address with the email address of the account you registered. The script promotes an existing account; it does not create a new user or change the account password.

After successful promotion, sign out and sign in again so the application receives the updated role. The admin dashboard is available at:
http://localhost:5173/admin
Keep this script and database credentials private. Never add real .env files, passwords, JWT secrets, or MongoDB credentials to Git.
REST API overview
All paths below are relative to /api. Protected endpoints require a Bearer token. Admin endpoints also require the administrator role.
Method	Path	Purpose

GET	/health	Health check
POST	/auth/register	Register a student
POST	/auth/login	Log in
GET	/auth/me	Get the current account
GET	/communities	List communities
GET	/communities/:id	Get community details
POST	/communities/:id/join	Toggle community membership
GET	/posts	Get feed with sorting and pagination
POST	/posts	Create a post
GET	/posts/:id	Get post details
DELETE	/posts/:id	Delete own post or moderate as admin
PATCH	/posts/:id/vote	Set vote (1, -1, or 0)
GET, POST	/posts/:id/comments	List or create comments
PATCH	/profile	Update profile
PATCH	/profile/password	Change password
GET	/search?q=keyword	Search posts and communities
GET	/admin/stats	Get dashboard totals
GET	/admin/analytics?days=7	Get analytics (7, 30, or 90 days)
GET	/admin/users	List users
PATCH	/admin/users/:id/block	Toggle blocked status
GET	/admin/posts	Get posts for moderation
POST	/admin/communities	Create a community
PATCH, DELETE	/admin/communities/:id	Edit or delete a community
Data model
- User: name, username, email, password hash, avatar, role, and blocked status.
- Community: name, slug, description, icon, members, and creator.
- Post: title, content, image, author, community, upvotes, and downvotes.
- Comment: post, author, and content.
Models use timestamps. Relationships use MongoDB ObjectIds.
Security
The application uses password hashing, expiring JWTs, protected routes, backend role and ownership checks, blocked-account checks, input validation, restricted CORS, and environment-based secrets.
- Public registration must never grant administrator privileges.
- Use a strong, unique JWT secret.
- Keep .env files out of version control.
- Never publish administrator credentials.
- Use a separate development database for local testing.
MongoDB transactions used for deletion require a replica set or a supported sharded cluster. MongoDB Atlas supports transactions.
Build and deployment
Frontend
Run the production build from client:
npm run build
For Vercel, configure the project root as client and the output directory as dist. Set VITE_API_URL to the deployed backend API URL.
Backend
For Render, configure the project root as server, the build command as npm install, and the start command as npm start.

Set the following environment variables in the backend hosting provider:
- PORT (if required by the host)
- MONGO_URI
- JWT_SECRET
- CLIENT_URL (the deployed frontend origin)
- NODE_ENV=production
After deployment, verify the frontend and the backend health endpoint. Add the confirmed production URLs to the Repository section above.
Current limitations and possible improvements
- Authentication is held in memory; refreshing the page requires signing in again. Refresh tokens and token revocation are future improvements.
- Admin pagination is client-side.
- Images are provided as URLs rather than uploaded files.
- Comments are flat; nested replies and notifications are future improvements.
- Analytics count existing records rather than using an immutable audit history.
- Dialog keyboard-focus management and automated test coverage need further work.
Author
ppuramanandini — GitHub
