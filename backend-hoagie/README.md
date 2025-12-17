# Backend Hoagie API

A NestJS-based RESTful API for managing hoagies (sandwiches), users, ingredients, and comments. This application allows users to create custom hoagies, share them with the community, and interact through comments.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Tech Stack](#tech-stack)
- [Setup](#setup)
- [Docker Compose](#docker-compose)
- [Running the Application](#running-the-application)
- [Seeding the Database](#seeding-the-database)
- [API Documentation](#api-documentation)
  - [Users Endpoints](#users-endpoints)
  - [Hoagies Endpoints](#hoagies-endpoints)
  - [Ingredients Endpoints](#ingredients-endpoints)
  - [Comments Endpoints](#comments-endpoints)

## 🔧 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **Yarn** (v1.22 or higher)
- **Docker** and **Docker Compose** (for running MongoDB)

## 🛠 Tech Stack

- **NestJS** - Progressive Node.js framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **Class Validator** - Request validation

## 🚀 Setup

### 1. Clone the repository

```bash
git clone https://github.com/diegohennrich/puzzle-challenge
cd backend-hoagie
```

### 2. Install dependencies

```bash
yarn install
```

### 3. Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database Configuration
DB_USERNAME=hoagie_admin
DB_PASSWORD=hoagie_password_123
DB_NAME=hoagie_db
DB_PORT=27017
DB_HOST=localhost

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRATION=7d

# Application
PORT=3000
```

> **Note**: Update the values according to your environment. For production, use strong passwords and keep your JWT secret secure.

## 🐳 Docker Compose

The application uses Docker Compose to run MongoDB and Mongo Express (database management UI) in containers.

### Docker Services

The `docker-compose.yml` file defines two services:

#### 1. MongoDB Service
- **Container Name**: `hoagie-mongodb`
- **Image**: `mongo:7.0`
- **Port**: `27017` (mapped to host)
- **Volumes**: 
  - `mongodb_data`: Persists database data
  - `mongodb_config`: Persists MongoDB configuration
- **Network**: `hoagie-network`

#### 2. Mongo Express Service
- **Container Name**: `hoagie-mongo-express`
- **Image**: `mongo-express:latest`
- **Port**: `8081` (mapped to host)
- **Purpose**: Web-based MongoDB admin interface
- **Access**: `http://localhost:8081`

### Starting Docker Services

To start the Docker containers, run:

```bash
docker compose up -d
```

This will:
- Download the required Docker images (if not already downloaded)
- Create a dedicated network (`hoagie-network`)
- Start MongoDB on port `27017`
- Start Mongo Express on port `8081`

### Stopping Docker Services

To stop the containers:

```bash
docker-compose down
```

To stop and remove all volumes (⚠️ **This will delete all data**):

```bash
docker-compose down -v
```

### Viewing Logs

To view container logs:

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f mongodb
docker-compose logs -f mongo-express
```

## 🏃 Running the Application

### Development Mode

Start the application in development mode with auto-reload:

```bash
yarn start:dev
```

The API will be available at `http://localhost:3000/api`

### Production Mode

1. Build the application:

```bash
yarn build
```

2. Start the production server:

```bash
yarn start:prod
```

### Debug Mode

Start the application in debug mode:

```bash
yarn start:debug
```

## 🌱 Seeding the Database

The application provides two seed scripts to populate the database with initial data.

### Important: Seed Order

Seeds must be run in the following order:

#### 1. Seed Ingredients (Required First)

This creates the base ingredients that will be used in hoagies:

```bash
yarn seed:ingredients
```

**What it creates:**
- 9 base ingredients: Lettuce, Tomato, Cheese, Ham, Mayo, Onion, Pickles, Bacon, Egg

#### 2. Seed Application Data (Required Second)

This creates users, hoagies, and comments:

```bash
yarn seed:app
```

**What it creates:**
- 5 users with credentials (email: `name@example.com`, password: `password123`)
- 25 hoagies (5 per user) with random ingredient combinations
- 50-100 comments on various hoagies

**Sample Users Created:**
- `john.smith@example.com` / `password123`
- `sarah.johnson@example.com` / `password123`
- `michael.brown@example.com` / `password123`
- `emily.davis@example.com` / `password123`
- `david.wilson@example.com` / `password123`

### Complete Setup Sequence

```bash
# 1. Start Docker services
docker-compose up -d

# 2. Wait a few seconds for MongoDB to initialize

# 3. Seed ingredients
yarn seed:ingredients

# 4. Seed application data
yarn seed:app

# 5. Start the application
yarn start:dev
```

---

## 📚 API Documentation

Base URL: `http://localhost:3000/api`

### Authentication

Protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 👥 Users Endpoints

### 1. Create User (Register)

Create a new user account.

**Endpoint:** `POST /api/users`

**Authentication:** Not required

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "createdAt": "2024-12-17T10:30:00.000Z",
    "updatedAt": "2024-12-17T10:30:00.000Z"
  }
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "Email already exists"
}
```

---

### 2. Login User

Authenticate a user and receive a JWT token.

**Endpoint:** `POST /api/users/login`

**Authentication:** Not required

**Request Body:**

```json
{
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john.doe@example.com"
    }
  }
}
```

**Error Response (401):**

```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 3. List Users

Get a paginated list of users.

**Endpoint:** `GET /api/users`

**Authentication:** Not required

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | number | No | 1 | Page number |

**Example Request:**

```
GET /api/users?page=1
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "users": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "createdAt": "2024-12-17T10:30:00.000Z"
      },
      {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Jane Smith",
        "email": "jane.smith@example.com",
        "createdAt": "2024-12-17T10:35:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 3,
      "totalUsers": 25,
      "perPage": 10
    }
  }
}
```

---

## 🥖 Hoagies Endpoints

### 1. Create Hoagie

Create a new hoagie with ingredients and optional image.

**Endpoint:** `POST /api/hoagies`

**Authentication:** Required (JWT)

**Content-Type:** `multipart/form-data`

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | Name of the hoagie |
| ingredients | array | Yes | Array of ingredient IDs |
| image | file | No | Image file (jpg, jpeg, png) |

**Example Request (using FormData):**

```javascript
const formData = new FormData();
formData.append('name', 'Classic Italian');
formData.append('ingredients', '["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012"]');
formData.append('image', fileInput.files[0]);
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Hoagie created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439021",
    "name": "Classic Italian",
    "creator": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john.doe@example.com"
    },
    "picture": "/uploads/hoagies/hoagie-1734431400000-123456789.jpg",
    "ingredients": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Ham"
      },
      {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Cheese"
      }
    ],
    "comments": [],
    "createdAt": "2024-12-17T10:30:00.000Z",
    "updatedAt": "2024-12-17T10:30:00.000Z"
  }
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "Name is required"
}
```

---

### 2. List My Hoagies

Get a paginated list of hoagies created by the authenticated user.

**Endpoint:** `GET /api/hoagies`

**Authentication:** Required (JWT)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | number | No | 1 | Page number |

**Example Request:**

```
GET /api/hoagies?page=1
Authorization: Bearer <your_token>
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "hoagies": [
      {
        "_id": "507f1f77bcf86cd799439021",
        "name": "Classic Italian",
        "creator": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "John Doe"
        },
        "picture": "/uploads/hoagies/hoagie-1734431400000-123456789.jpg",
        "ingredients": [
          {
            "_id": "507f1f77bcf86cd799439011",
            "name": "Ham"
          },
          {
            "_id": "507f1f77bcf86cd799439012",
            "name": "Cheese"
          }
        ],
        "comments": [],
        "createdAt": "2024-12-17T10:30:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 2,
      "totalHoagies": 15,
      "perPage": 10
    }
  }
}
```

---

### 3. List Community Hoagies

Get a paginated list of all hoagies from the community.

**Endpoint:** `GET /api/community/hoagies`

**Authentication:** Not required

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | number | No | 1 | Page number |

**Example Request:**

```
GET /api/community/hoagies?page=1
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "hoagies": [
      {
        "_id": "507f1f77bcf86cd799439021",
        "name": "BBQ Chicken",
        "creator": {
          "_id": "507f1f77bcf86cd799439012",
          "name": "Jane Smith",
          "email": "jane.smith@example.com"
        },
        "picture": "/uploads/hoagies/hoagie-1734431500000-987654321.jpg",
        "ingredients": [
          {
            "_id": "507f1f77bcf86cd799439013",
            "name": "Bacon"
          },
          {
            "_id": "507f1f77bcf86cd799439014",
            "name": "Lettuce"
          }
        ],
        "comments": [
          {
            "_id": "507f1f77bcf86cd799439031",
            "text": "This looks delicious!",
            "user": {
              "_id": "507f1f77bcf86cd799439011",
              "name": "John Doe"
            }
          }
        ],
        "createdAt": "2024-12-17T10:35:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalHoagies": 50,
      "perPage": 10
    }
  }
}
```

---

### 4. Show Hoagie Details

Get detailed information about a specific hoagie.

**Endpoint:** `GET /api/hoagies/:id`

**Authentication:** Not required

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | string | Yes | Hoagie ID |

**Example Request:**

```
GET /api/hoagies/507f1f77bcf86cd799439021
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439021",
    "name": "Classic Italian",
    "creator": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john.doe@example.com"
    },
    "picture": "/uploads/hoagies/hoagie-1734431400000-123456789.jpg",
    "ingredients": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Ham",
        "createdAt": "2024-12-17T09:00:00.000Z"
      },
      {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Cheese",
        "createdAt": "2024-12-17T09:00:00.000Z"
      }
    ],
    "comments": [
      {
        "_id": "507f1f77bcf86cd799439031",
        "text": "This looks amazing!",
        "user": {
          "_id": "507f1f77bcf86cd799439012",
          "name": "Jane Smith"
        },
        "createdAt": "2024-12-17T11:00:00.000Z"
      }
    ],
    "createdAt": "2024-12-17T10:30:00.000Z",
    "updatedAt": "2024-12-17T11:00:00.000Z"
  }
}
```

**Error Response (404):**

```json
{
  "success": false,
  "message": "Hoagie not found"
}
```

---

## 🧪 Ingredients Endpoints

### 1. List Ingredients

Get a paginated list of all available ingredients.

**Endpoint:** `GET /api/ingredients`

**Authentication:** Not required

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | number | No | 1 | Page number |

**Example Request:**

```
GET /api/ingredients?page=1
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "ingredients": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Lettuce",
        "createdAt": "2024-12-17T09:00:00.000Z"
      },
      {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Tomato",
        "createdAt": "2024-12-17T09:00:00.000Z"
      },
      {
        "_id": "507f1f77bcf86cd799439013",
        "name": "Cheese",
        "createdAt": "2024-12-17T09:00:00.000Z"
      },
      {
        "_id": "507f1f77bcf86cd799439014",
        "name": "Ham",
        "createdAt": "2024-12-17T09:00:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 1,
      "totalIngredients": 9,
      "perPage": 10
    }
  }
}
```

---

## 💬 Comments Endpoints

### 1. Create Comment

Add a comment to a hoagie.

**Endpoint:** `POST /api/comments`

**Authentication:** Required (JWT)

**Request Body:**

```json
{
  "text": "This looks absolutely delicious!",
  "hoagie": "507f1f77bcf86cd799439021"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Comment created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439031",
    "text": "This looks absolutely delicious!",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john.doe@example.com"
    },
    "hoagie": "507f1f77bcf86cd799439021",
    "createdAt": "2024-12-17T11:00:00.000Z",
    "updatedAt": "2024-12-17T11:00:00.000Z"
  }
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "Comment is required"
}
```

**Error Response (404):**

```json
{
  "success": false,
  "message": "Hoagie not found"
}
```

---

## 📝 Notes

### File Uploads

- Images are stored in the `/uploads/hoagies/` directory
- Allowed formats: JPG, JPEG, PNG
- Maximum file size: 5MB
- Files are renamed with timestamp and random number for uniqueness
- Access uploaded images via: `http://localhost:3000/uploads/hoagies/<filename>`

### Pagination

All paginated endpoints return 10 items per page by default.

### Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error description here"
}
```

### Response Interceptor

All successful responses are wrapped in a standardized format:

```json
{
  "success": true,
  "message": "Operation description",
  "data": { /* response data */ }
}
```

---

## 🧪 Testing

Run unit tests:

```bash
yarn test
```

Run e2e tests:

```bash
yarn test:e2e
```

Run tests with coverage:

```bash
yarn test:cov
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the UNLICENSED license.

---

## 👨‍💻 Development

### Code Style

The project uses ESLint and Prettier for code formatting:

```bash
# Run linter
yarn lint

# Format code
yarn format
```

### Project Structure

```
src/
├── container/          # Shared configurations and utilities
│   ├── config/        # Configuration services (database, multer)
│   ├── utils/         # Utilities (guards, pipes, filters, interceptors)
│   └── validations/   # Custom validators
├── database/
│   └── seeds/         # Database seed files
├── modules/           # Feature modules
│   ├── users/         # User management
│   ├── hoagies/       # Hoagie management
│   ├── ingredients/   # Ingredient management
│   └── comments/      # Comment management
└── main.ts            # Application entry point
```

---

Made with ❤️ using NestJS

