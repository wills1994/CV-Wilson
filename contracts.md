# API Contracts — Wilson Dsouza Portfolio

## Mocked Data in `mock.js`
- `profileData`: Static CV content (name, title, skills, experience, etc.) — stays as static frontend data, no backend needed.
- **Contact form**: Currently saves to `localStorage`. Will be wired to backend POST endpoint.

## Backend Endpoints

### 1. `POST /api/contact`
**Purpose**: Save contact form submissions to MongoDB
**Request body**:
```json
{ "name": "string", "email": "string", "message": "string" }
```
**Response**: `{ "id": "string", "name": "string", "email": "string", "message": "string", "created_at": "ISO datetime" }`
**Status**: 201

### 2. `GET /api/contact`
**Purpose**: Retrieve all contact messages (admin use)
**Response**: `[{ "id", "name", "email", "message", "created_at" }]`

### 3. `POST /api/visitor`
**Purpose**: Track page visits
**Request body**: `{ "page": "string", "user_agent": "string" }`
**Response**: `{ "id": "string", "page": "string", "visited_at": "ISO datetime" }`

### 4. `GET /api/visitor/count`
**Purpose**: Get total visitor count
**Response**: `{ "count": number }`

## Frontend Integration
- `ContactSection` in `Portfolio.jsx`: Replace `localStorage` logic with `axios.post(API + '/contact', formData)`
- Add visitor tracking call on page mount in `App.js`
