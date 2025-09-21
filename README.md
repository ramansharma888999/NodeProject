# 🚀 Express Authentication API

A simple authentication API built with **Express.js**, **JWT**, and **MongoDB**.  
It provides user registration, login, and role-based access control.

---

## 🔗 GitHub Repository

[👉 View on GitHub](https://github.com/your-username/your-repo-name)

---

## ✨ Features

- 👤 **User Authentication**
  - Register & login with JWT
  - Role-based access (`user`, `admin`)
- 📝 **Posts**
  - Create, read, update, delete posts
  - Ownership check on update & delete
- 💬 **Comments**
  - Comment on posts
  - Manage your comments
- 🔒 Middleware for protected routes

---

## 📦 Installation

```bash
# Clone the repo
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

# Install dependencies
npm install
```

## 📚 API Endpoints

### 🔐 Authentication (`/api/auth`)

| Method | Endpoint    | Description               | Auth Required |
| ------ | ----------- | ------------------------- | ------------- |
| POST   | `/register` | Register a new user       | ❌            |
| POST   | `/login`    | Login user and return JWT | ❌            |

---

### 📝 Posts (`/api/posts`)

| Method | Endpoint | Description              | Auth Required |
| ------ | -------- | ------------------------ | ------------- |
| GET    | `/`      | Get all posts            | ✅            |
| POST   | `/`      | Create a new post        | ✅            |
| GET    | `/:id`   | Get single post by ID    | ✅            |
| PUT    | `/:id`   | Update post (owner only) | ✅            |
| DELETE | `/:id`   | Delete post (owner only) | ✅            |

---

### 💬 Comments (`/api/comments`)

| Method | Endpoint | Description                            | Auth Required |
| ------ | -------- | -------------------------------------- | ------------- |
| GET    | `/`      | Get comments (optionally by `post_id`) | ✅            |
| POST   | `/`      | Create a new comment                   | ✅            |
| GET    | `/:id`   | Get single comment by ID               | ✅            |
| PUT    | `/:id`   | Update comment (owner only)            | ✅            |
| DELETE | `/:id`   | Delete comment (owner only)            | ✅            |

---

## 🛠️ Tech Stack

- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **JWT** for authentication
- **Bcrypt.js** for password hashing
