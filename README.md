IntelliSQR Todo Application

This project is a small full-stack Todo application that I built as part of the IntelliSQR hiring assignment.
The goal was to create a working system with user authentication, password reset, and basic todo management features using a modern tech stack.

I decided to structure the project into a separate backend and frontend so both sides stay clean and easy to maintain.

⸻

🚀 Tech Stack

Backend
	•	Node.js
	•	Express
	•	TypeScript
	•	MongoDB (Atlas)
	•	JWT Authentication
	•	Mongoose
	•	Bcrypt (password hashing)

Frontend
	•	React (Vite + TypeScript)
	•	React Router
	•	React Query
	•	Zustand (state management)
	•	React Hook Form + Zod (validation)
	•	Axios

⸻

🔐 Features Implemented

Authentication
	•	Signup
	•	Login
	•	JWT-based session handling
	•	Forgot password
	•	Reset password (token-based)

Todo Management
	•	Create todo
	•	List todos
	•	Mark todo as completed / not completed
	•	Delete todo

Each user only sees their own todos.

Error Logging

All server-side errors are saved into a dedicated logs collection in MongoDB.
This was part of the assignment and helps in debugging and monitoring.

⸻

📁 Project Structure

intellisqr-todo-app/
 ├── backend/
 │    ├── src/
 │    ├── package.json
 │    └── tsconfig.json
 └── frontend/
      ├── src/
      ├── package.json
      └── vite.config.ts
      
I kept the folder structure simple and close to real-world production layouts.

🛠️ How to Run the Project Locally

Backend:

cd backend
npm install
npm run dev

Create a .env file inside backend/:

MONGO_URI=your_mongo_uri_here
PORT=4000
JWT_SECRET=your_secret_here
CLIENT_ORIGIN=http://localhost:5173

Frontend:

cd frontend
npm install
npm run dev

🗄️ Database (MongoDB)

I used MongoDB Atlas for the database.
Collections created:
	•	users
	•	todos
	•	logs

⸻

🎥 Demo Video

I also recorded a short walkthrough video for the assignment.
(Insert your Google Drive link here)

⸻

📝 Notes & Assumptions
	•	For password reset, instead of sending emails, the backend returns a reset token directly. Since this is an assignment project, it keeps things simple without needing external email services.
	•	Todos are user-specific and protected using JWT.
	•	The UI is intentionally minimal to focus on functionality rather than design.

⸻

✔️ Conclusion

This project was a good exercise in putting together a complete MERN-based workflow with TypeScript, form validation, and API handling.
If you want to review any part of the code or need further clarification, feel free to reach out.
