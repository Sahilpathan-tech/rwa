# 🌍 Real World Assets (RWA) – aOS Buildathon 2025  

## 📌 Overview  
This project was built for the **aOS Global Buildathon 2025 – Track 1 (Real World Assets)**.  

The aim of the **RWA project** is to provide a backend solution that helps **digitize, manage, and interact with physical assets** in a secure and scalable way. By bridging real-world assets with digital systems, we enable easier tracking, ownership verification, and transactions.  

---

## 🚀 Features  
- 🔐 **Secure Authentication** with JWT  
- 📦 **Asset Management** – create, read, update, delete assets  
- 🏷️ **Ownership Tracking** – associate assets with users  
- 📑 **Transaction Support** – maintain asset transaction history  
- 💾 **MySQL Database** – reliable data storage with TypeORM  
- ⚡ **REST APIs** – clean endpoints for integration with frontend or mobile apps  

---

## 🛠️ Tech Stack  
- **Backend Framework**: NestJS  
- **Database**: MySQL  
- **ORM**: TypeORM  
- **Authentication**: JWT  
- **API Testing**: Echo API / Postman  

---

## 📂 Project Structure  
```
rwa/
│── src/
│   │── assets/       # Asset module (CRUD operations)
│   │── users/        # User module
│   │── auth/         # Auth module with JWT
│   │── app.module.ts # Main app module
│   │── main.ts       # Entry point
│
│── package.json
│── tsconfig.json
│── README.md
```

---

## ⚙️ Setup Instructions  

### 1️⃣ Clone Repository  
```bash
git clone https://github.com/Sahilpathan-tech/rwa.git
cd rwa
```

### 2️⃣ Install Dependencies  
```bash
npm install
```

### 3️⃣ Configure Environment  
Create a `.env` file in root directory:  
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=yourpassword
DB_NAME=rwa_db
JWT_SECRET=your-secret-key
```

### 4️⃣ Run Migrations (if applicable)  
```bash
npm run typeorm migration:run
```

### 5️⃣ Start Development Server  
```bash
npm run start:dev
```

Backend will run at:  
👉 `http://localhost:3000`

---

## 📡 API Endpoints  

### 🔑 Authentication  
- `POST /auth/register` – Register new user  
- `POST /auth/login` – Login & get JWT  

### 📦 Assets  
- `GET /assets` – Fetch all assets  
- `POST /assets` – Create new asset  
- `PATCH /assets/:id` – Update asset  
- `DELETE /assets/:id` – Delete asset  


---

## 👨‍💻 Author

Sahil Pathan – Solo Developer

GitHub: Sahilpathan-tech
