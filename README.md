# Mini Technical Test – React + NestJS

## 📦 Tech Stack

- Backend: NestJS + PostgreSQL
- Frontend: React (Vite)
- Validation: class-validator
- AI (Bonus): Ollama (local LLM)

---

## 🚀 Cara Menjalankan Project

### 1️⃣ Backend

cd backend-test-goodeva
npm install
cp .env.example .env
npm run start:dev

Backend berjalan di:
http://localhost:3000

Pastikan PostgreSQL sudah berjalan dan DATABASE_URL sesuai.

---

### 2️⃣ Frontend

cd frontend
npm install
npm run dev

Frontend berjalan di:
http://localhost:5173

---

## 🐳 Running with Docker

Make sure Docker is installed.

From root directory:

docker compose up --build

Services:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- PostgreSQL: localhost:5432

To stop:
docker compose down

## 🟢 Node Version

Node.js >= 20.19 (tested with v24.11.1)

---

## 🧠 Keputusan Teknis

1. Menggunakan DTO + class-validator untuk memastikan validasi request konsisten.
2. Menggunakan query parameter untuk search agar scalable dan RESTful.
3. Integrasi AI menggunakan Ollama (local LLM) agar tidak bergantung pada API berbayar.

---

## ✨ Fitur

- Create Todo
- Search Todo
- Update Status (`created`, `on_going`, `completed`, `problem`)
- Optional `problem_desc`
- AI Recommendation (jika status = problem)
- Loading & error state handling