# API INTEGRATION VIDEO-BELAJAR

## Video Belajar Backend

### Product Overview

Video Belajar Backend is a RESTful API service built to power and support self-learning platforms, providing structured access to learning content, users, and tutors.

#### API Endpoints Structure

**Authentication Routes** (`/api/v1/auth/`) || FUTURE

- `POST /register` - User registration
- `POST /login` - User authentication
- `POST /logout` - User logout (secured)
- `GET /current-user` - Get current user info (secured)
- `POST /change-password` - Change user password (secured)
- `POST /refresh-token` - Refresh access token
- `GET /verify-email/:verificationToken` - Email verification
- `POST /forgot-password` - Request password reset
- `POST /reset-password/:resetToken` - Reset forgotten password
- `POST /resend-email-verification` - Resend verification email (secured)

**Courses Routes** (`/api/v1/courses/`)

- `POST /` - Create product course

```json
{
  "meta": {
    "status": 201,
    "message": "success create course"
  },
  "data": {
    "course_id": 5,
    "course_name": "Belajar React",
    "description": "Kursus backend dasar menggunakan Node.js",
    "user_id": null,
    "category_id": null,
    "rating": null,
    "review_count": 0,
    "price": "200000",
    "duration": null,
    "certificate": false,
    "createdat": "2025-10-09T16:10:24.614Z",
    "updatedat": null
  }
}
```

- `GET /` - Get product course

  ```json
  {
    "meta": {
      "status": 200,
      "message": "success get course"
    },
    "data": [
      {
        "course_id": 5,
        "course_name": "Belajar React",
        "description": "Kursus backend dasar menggunakan Node.js",
        "user_id": null,
        "category_id": null,
        "rating": null,
        "review_count": 0,
        "price": "200000",
        "duration": null,
        "certificate": false,
        "createdat": "2025-10-09T16:10:24.614Z",
        "updatedat": null,
        "Category": null,
        "UserBase": null
      }
    ]
  }
  ```

- `GET /:id` - Get product course details

```json
{
  "meta": {
    "status": 200,
    "message": "success get course detail"
  },
  "data": {
    "course_id": 5,
    "course_name": "Belajar React",
    "description": "Kursus backend dasar menggunakan Node.js",
    "user_id": null,
    "category_id": null,
    "rating": null,
    "review_count": 0,
    "price": "200000",
    "duration": null,
    "certificate": false,
    "createdat": "2025-10-09T16:10:24.614Z",
    "updatedat": null,
    "Category": null,
    "UserBase": null,
    "Sections": []
  }
}
```

- `PUT /:id` - Update product course

  ```json
  {
    "meta": {
      "status": 200,
      "message": "success update course"
    },
    "data": {
      "course_id": 5,
      "course_name": "Belajar Node JS",
      "description": "Kursus backend dasar menggunakan Node.js",
      "user_id": null,
      "category_id": null,
      "rating": null,
      "review_count": 0,
      "price": "200000",
      "duration": null,
      "certificate": false,
      "createdat": "2025-10-09T16:10:24.614Z",
      "updatedat": null
    }
  }
  ```

- `DELETE /:id` - Delete product course

```json
{
  "meta": {
    "status": 200,
    "message": "success delete course"
  },
  "data": 5
}
```

**Health Check** (`/api/v1/healthcheck/`)

- `GET /` - System health status

```json
{
  "meta": {
    "status": 200,
    "message": "server is healthy"
  },
  "data": null
}
```
