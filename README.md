# ☁️ CloudPulse – API Monitoring & Service Management

CloudPulse is a MERN-stack application designed to manage services and monitor their availability through RESTful APIs. It provides a backend system for registering services, retrieving service information, updating service details, and deleting services.

## 🚀 Features

- **Health Check API:** Check whether the backend server is running.
- **Service Management:** Create, retrieve, update, and delete services.
- **MongoDB Integration:** Store service information using MongoDB.
- **RESTful API Architecture:** Organized routes, controllers, and models.
- **Frontend Interface:** React-based client application.
- **API Testing:** Test API endpoints using Postman.
- **Environment Configuration:** Secure configuration using environment variables.

## 🛠️ Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

### Tools
- Visual Studio Code
- Postman
- Git & GitHub
- MongoDB Atlas

## 📁 Project Structure

```text
CloudPulse/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── serviceController.js
│   │   ├── models/
│   │   │   └── Service.js
│   │   ├── routes/
│   │   │   └── serviceRoutes.js
│   │   └── server.js
│   ├── package.json
│   └── .gitignore
│
└── .gitignore
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Raushansinghania/CloudPulse.git
cd CloudPulse
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

## 🔗 API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/api/health` | Server health check |
| POST | `/api/services` | Create a service |
| GET | `/api/services` | Get all services |
| PUT | `/api/services/:id` | Update a service |
| DELETE | `/api/services/:id` | Delete a service |

## 🧪 API Testing with Postman

The following operations were tested using Postman:

1. Health Check – Verify backend availability.
2. Create Service – Add a new service.
3. Get Services – Retrieve all registered services.
4. Update Service – Modify existing service details.
5. Delete Service – Remove a service.

### Sample POST Request

**URL:** `http://localhost:5000/api/services`

**Method:** POST

**Body (JSON):**

```json
{
  "name": "Cloud Storage",
  "url": "https://cloudpulse.com/storage",
  "description": "Secure cloud storage service",
  "price": 499,
  "category": "Technology"
}
```

## 🔒 Security

- Environment variables are used for database configuration.
- Sensitive credentials are excluded using `.gitignore`.
- MongoDB connection is managed through environment configuration.

## 🎯 Project Objective

The main objective of CloudPulse is to demonstrate full-stack development skills, REST API development, database integration, CRUD operations, and API testing using Postman.

## 👨‍💻 Developer

**Raushan Kumar**

- GitHub: [Raushansinghania](https://github.com/Raushansinghania)
- Project: [CloudPulse](https://github.com/Raushansinghania/CloudPulse)

---

⭐ If you find this project useful, consider giving it a star!

**Built with ❤️ using the MERN Stack.**
