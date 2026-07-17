# 📚 Library Management System (Backend)

A RESTful backend application developed using **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** following the **MVC Architecture**. The project provides secure user authentication, role-based authorization, and complete CRUD operations for managing library books.

---

## 🚀 Features

### 🔐 Authentication
- User Registration
- User Login
- Password Hashing using **bcrypt**
- JWT Authentication
- Role-Based Authorization (Admin/User)

### 📖 Book Management
- Add Book (Admin)
- Update Book (Admin)
- Delete Book (Admin)
- View All Books
- View Single Book

### ✅ Validation
- Required Field Validation
- Duplicate Email Validation
- Duplicate ISBN Validation
- Proper Error Handling
- Standard HTTP Status Codes

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcrypt
- dotenv

---

## 📂 Project Structure

```
Library-Management-System/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── bookController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── adminMiddleware.js
│
├── models/
│   ├── User.js
│   └── Book.js
│
├── routes/
│   ├── authRoutes.js
│   └── bookRoutes.js
│
├── .env
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/library-management-system.git
```

### 2. Navigate to the Project Folder

```bash
cd library-management-system
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Start the Server

```bash
npm run dev
```

or

```bash
npm start
```

---

## 📌 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get a single book |
| POST | `/api/books` | Add a new book (Admin) |
| PUT | `/api/books/:id` | Update a book (Admin) |
| DELETE | `/api/books/:id` | Delete a book (Admin) |

---

## 📡 HTTP Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## 🧪 API Testing

You can test the API using:
- Thunder Client (VS Code)
- Postman

---


---

## 👩‍💻 Author

**Apeksha Rodd**

Backend Practice Project – **Library Management System**

⭐ If you found this project useful, don't forget to **Star** this repository!
