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

**Project Routes** (`/api/v1/products/`)

- `POST /` - Create product course

```json
{
  "meta": {
    "status": 201,
    "message": "success create product"
  },
  "data": {
    "id": 6,
    "tutor_id": null,
    "thumbnail": "https://photutorial.com/wp-content/uploads/2023/04/Featured-image-AI-image-generators-by-Midjourney.png",
    "title": "Belajar React",
    "description": "Belajar React",
    "category": "Programmer",
    "price": "200000",
    "discount": "0",
    "duration": null,
    "created_at": "2025-10-08T12:37:20.049Z"
  }
}
```

- `GET /` - Get product course

  ```json
  {
    "meta": {
      "status": 200,
      "message": "success get products"
    },
    "data": [
      {
        "id": 6,
        "tutor_id": null,
        "thumbnail": "https://photutorial.com/wp-content/uploads/2023/04/Featured-image-AI-image-generators-by-Midjourney.png",
        "title": "Belajar React",
        "description": "Belajar React",
        "category": "Programmer",
        "price": "200000",
        "discount": "0",
        "duration": null,
        "created_at": "2025-10-08T12:37:20.049Z",
        "Tutor": null,
        "Reviews": [],
        "Moduls": []
      }
    ]
  }
  ```

- `GET /:id` - Get product course details

```json
{
  "meta": {
    "status": 200,
    "message": "success get product detail"
  },
  "data": {
    "id": 6,
    "tutor_id": null,
    "thumbnail": "https://photutorial.com/wp-content/uploads/2023/04/Featured-image-AI-image-generators-by-Midjourney.png",
    "title": "Belajar React",
    "description": "Belajar React",
    "category": "Programmer",
    "price": "200000",
    "discount": "0",
    "duration": null,
    "created_at": "2025-10-08T12:37:20.049Z",
    "Tutor": null,
    "Reviews": [],
    "Moduls": []
  }
}
```

- `PUT /:id` - Update product course

  ```json
  {
    "meta": {
      "status": 200,
      "message": "success update product"
    },
    "data": {
      "id": 6,
      "tutor_id": null,
      "thumbnail": "avatar",
      "title": "Belajar Node JS",
      "description": "Belajar Node JS",
      "category": "Programmer",
      "price": "200000",
      "discount": "0",
      "duration": null,
      "created_at": "2025-10-08T12:37:20.049Z"
    }
  }
  ```

- `DELETE /:id` - Delete product course

```json
{
  "meta": {
    "status": 200,
    "message": "success delete product"
  },
  "data": {
    "id": 6,
    "tutor_id": null,
    "thumbnail": "avatar",
    "title": "Belajar Node JS",
    "description": "Belajar Node JS",
    "category": "Programmer",
    "price": "200000",
    "discount": "0",
    "duration": null,
    "created_at": "2025-10-08T12:37:20.049Z"
  }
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
