# 🚀 DevTask - Containerized Task Management Application

A simple Task Management Web Application built with **Node.js**, **Express.js**, and **EJS**, containerized using **Docker** and automated with **GitHub Actions CI**.

---

## 📌 Features

- ✅ Add Task
- ✅ Delete Task
- ✅ Health Check API
- ✅ Environment Variables (.env)
- ✅ HTTP Request Logging (Morgan)
- ✅ Docker Support
- ✅ Docker Compose
- ✅ GitHub Actions CI Workflow

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- EJS
- Docker
- Docker Compose
- Git
- GitHub Actions
- Dotenv
- Morgan

---

## 📂 Project Structure

```
devtask/
│── .github/
│── public/
│── views/
│── app.js
│── Dockerfile
│── docker-compose.yml
│── package.json
│── README.md
```

---

## 🚀 Run Locally

### Install Dependencies

```bash
npm install
```

### Start Application

```bash
npm start
```

Application runs at:

```
http://localhost:5000
```

---

## 🐳 Docker

Build Image

```bash
docker build -t devtask .
```

Run Container

```bash
docker run -p 5000:5000 devtask
```

Using Docker Compose

```bash
docker compose up -d --build
```

---

## ❤️ Health Check

```
GET /health
```

Response

```json
{
  "status": "UP",
  "service": "DevTask"
}
```

---

## 👨‍💻 Author

**Aditya Kumar**

GitHub: https://github.com/smileadi-lgtm
