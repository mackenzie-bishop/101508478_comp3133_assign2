# COMP3133 Assignment 2 Starter Bundle

This bundle contains:
- `backend/` - Node.js + Express + GraphQL + MongoDB + JWT + image upload
- `frontend/` - Angular + Apollo Angular + Bootstrap

The project supports:
- Signup
- Login
- Token-based session storage
- Protected routes
- Employee list in table format
- Search by department or position
- Add employee with profile image upload
- View employee details
- Edit employee
- Delete employee
- Logout

---

## 1. Rename folders and repository names

Replace `1014056` with **your own student ID** everywhere:
- folder names
- Angular app name
- GitHub repository name

Recommended overall folder:

```text
studentID_comp3133_assignment/
├── backend/
└── frontend/
```

Recommended GitHub repositories:
- `studentID_comp3133_assignment2` for frontend if your professor specifically wants that format
- optionally one repo for the full stack project

---

## 2. MongoDB Atlas setup

1. Go to MongoDB Atlas.
2. Create a free cluster.
3. Create a database user.
4. Add your current IP to Network Access.
5. Click **Connect** -> **Drivers**.
6. Copy the connection string.
7. In `backend/`, create a file named `.env` from `.env.example`.
8. Paste your MongoDB connection string into `MONGODB_URI`.

Example:

```env
PORT=4000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/comp3133_assignment2?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_key_12345
CLIENT_URL=http://localhost:4200
```

---

## 3. Run the backend

Open terminal 1:

```bash
cd backend
npm install
npm run dev
```

Expected URL:
- Backend root: `http://localhost:4000`
- GraphQL endpoint: `http://localhost:4000/graphql`

---

## 4. Run the frontend

Open terminal 2:

```bash
cd frontend
npm install
npm start
```

Expected URL:
- Frontend: `http://localhost:4200`

---

## 5. How the system works

### Auth flow
- User signs up or logs in
- Backend returns a JWT token
- Frontend stores token in localStorage
- Apollo sends token in Authorization header
- Auth guard protects employee pages

### Employee flow
- List employees after login
- Search by department or position
- Add new employee
- Upload profile image using REST `/upload`
- Save returned image URL in employee GraphQL record
- Edit employee
- View employee details
- Delete employee

---

## 6. How to create the GitHub repo and push everything

### A. Create repo on GitHub
Create a new repository named:

```text
studentID_comp3133_assignment2
```

If private, add your professor as collaborator:
- username: `pritamworld`

### B. Push code
Inside the main project folder:

```bash
git init
git add .
git commit -m "Initial full stack assignment setup"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/studentID_comp3133_assignment2.git
git push -u origin main
```

### C. Make regular commits
Examples:

```bash
git add .
git commit -m "Added GraphQL authentication"
git commit -m "Built employee list and search UI"
git commit -m "Implemented add edit and delete employee features"
git commit -m "Added image upload support"
git commit -m "Prepared project for deployment"
git push
```

---

## 7. Important files to show in your demo

### Backend
- `server.js`
- `graphql/schema.js`
- `graphql/resolvers.js`
- `models/User.js`
- `models/Employee.js`
- `middleware/auth.js`

### Frontend
- `src/main.ts`
- `src/app/app.routes.ts`
- `src/app/core/services/auth.service.ts`
- `src/app/core/services/employee.service.ts`
- `src/app/core/guards/auth.guard.ts`
- `src/app/graphql/operations.ts`
- login/signup/employee page components

---

## 8. Testing checklist before submission

Test these in order:

1. Signup a user
2. Logout
3. Login with same user
4. Add employee
5. Add employee with image
6. Search by department
7. Search by position
8. View employee details
9. Edit employee
10. Delete employee
11. Logout and verify protected pages redirect to login

---

## 9. Deployment options

### Backend deployment
You can deploy backend to:
- Render
- Railway
- Cyclic
- Heroku alternative platforms

Basic steps:
1. Push backend to GitHub
2. Create a new web service on Render or Railway
3. Set environment variables:
   - `PORT`
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `CLIENT_URL`
4. Start command:

```bash
node server.js
```

### Frontend deployment
You can deploy frontend to:
- Vercel
- Netlify
- Render static site

Before deployment, update `frontend/src/environments/environment.ts` with your deployed backend URLs.

Example:

```ts
export const environment = {
  production: false,
  graphqlUrl: 'https://your-backend-url.onrender.com/graphql',
  uploadUrl: 'https://your-backend-url.onrender.com/upload'
};
```

Then build and deploy:

```bash
cd frontend
npm install
npm run build
```

Upload the build output to your static hosting provider.

---

## 10. What you may still need to adjust manually

Because every Assignment 1 backend is slightly different, you may need to:
- merge this GraphQL schema into your existing backend
- adjust package versions if your Angular CLI version differs
- rename the project from `1014056` to your own student ID
- update environment URLs after deployment

---

## 11. Sample demo script

"This project is a full stack employee management application. The frontend is built with Angular and Apollo Angular, and the backend uses Node.js, Express, GraphQL, and MongoDB. The app supports authentication, employee CRUD operations, employee search by department or position, file upload for employee profile pictures, route protection, and logout session handling."

---

## 12. Final submission advice

Before submitting:
- replace placeholder student ID
- verify professor collaborator if repo is private
- include deployed frontend URL
- include deployed backend URL
- include README steps
- test the full flow one final time

