# API Documentation

## 📌 Base URLs

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **ML Service**: http://localhost:8001

## 🔌 Student Management API

### Add Student
```http
POST /api/students
Content-Type: application/json

{
  "name": "John Doe",
  "rollNo": "001",
  "class": "10A",
  "email": "john@example.com"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Student added successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "rollNo": "001",
    "class": "10A",
    "email": "john@example.com",
    "createdAt": "2024-04-18T10:30:00Z"
  }
}
```

### Get All Students
```http
GET /api/students
```

**Response (200):**
```json
{
  "success": true,
  "data": [ /* array of students */ ],
  "total": 15
}
```

### Get Student by ID
```http
GET /api/students/:id
```

**Response (200):**
```json
{
  "success": true,
  "data": { /* student object */ }
}
```

### Delete Student
```http
DELETE /api/students/:id
```

**Response (200):**
```json
{
  "success": true,
  "message": "Student deleted successfully"
}
```

## 📊 Performance API

### Add Marks
```http
POST /api/performance/marks
Content-Type: application/json

{
  "studentId": "507f1f77bcf86cd799439011",
  "subject": "Mathematics",
  "marks": 85
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Marks added successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "studentId": "507f1f77bcf86cd799439011",
    "subject": "Mathematics",
    "marks": 85,
    "date": "2024-04-18T10:30:00Z"
  }
}
```

### Add Attendance
```http
POST /api/performance/attendance
Content-Type: application/json

{
  "studentId": "507f1f77bcf86cd799439011",
  "totalDays": 100,
  "attendedDays": 90,
  "month": "2024-04"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Attendance added successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "studentId": "507f1f77bcf86cd799439011",
    "totalDays": 100,
    "attendedDays": 90,
    "month": "2024-04"
  }
}
```

### Add Assignment
```http
POST /api/performance/assignment
Content-Type: application/json

{
  "studentId": "507f1f77bcf86cd799439011",
  "title": "Project Work",
  "score": 88
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Assignment added successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "studentId": "507f1f77bcf86cd799439011",
    "title": "Project Work",
    "score": 88,
    "date": "2024-04-18T10:30:00Z"
  }
}
```

### Get Performance
```http
GET /api/performance/:studentId
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "avgMarks": "82.50",
    "attendancePercentage": "90.00",
    "assignmentScore": "88.00",
    "totalMarks": 4,
    "totalAssignments": 2,
    "subjectPerformance": [
      {
        "subject": "Mathematics",
        "average": "85.00",
        "total": 2
      },
      {
        "subject": "English",
        "average": "80.00",
        "total": 2
      }
    ],
    "markHistory": [ /* array of marks */ ],
    "assignmentHistory": [ /* array of assignments */ ]
  }
}
```

### Get Prediction
```http
POST /api/performance/:studentId/predict
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "predicted_score": 84.50,
    "risk_level": "Low",
    "confidence": 0.9245
  }
}
```

## 🤖 ML Service API

### Health Check
```http
GET /health
```

**Response (200):**
```json
{
  "status": "healthy",
  "service": "ML Service"
}
```

### Get Prediction
```http
POST /predict
Content-Type: application/json

{
  "avg_marks": 82.5,
  "attendance_pct": 90.0,
  "assignment_score": 88.0
}
```

**Response (200):**
```json
{
  "predicted_score": 84.50,
  "risk_level": "Low",
  "confidence": 0.9245
}
```

## 🔍 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Detailed error message"
}
```

## 📝 Data Validation

### Marks
- Subject: string, required
- Marks: number, 0-100, required

### Attendance
- Total Days: number, > 0, required
- Attended Days: number, > 0, required
- Month: string, format YYYY-MM

### Assignment
- Title: string, required
- Score: number, 0-100, required

### Student
- Name: string, required
- Roll No: string, unique, required
- Class: string, required
- Email: string, optional

## 🧪 Testing with cURL

### Add Student
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "rollNo": "002",
    "class": "10B"
  }'
```

### Get All Students
```bash
curl http://localhost:5000/api/students
```

### Get Prediction
```bash
curl -X POST http://localhost:8001/predict \
  -H "Content-Type: application/json" \
  -d '{
    "avg_marks": 85,
    "attendance_pct": 92,
    "assignment_score": 90
  }'
```

## ⚡ Performance Tips

1. **Batch Operations**: Send multiple marks/attendance in one request if possible
2. **Caching**: Frontend caches student list in state
3. **Pagination**: Implement for large datasets (future enhancement)
4. **Indexing**: Database indexes on studentId for faster queries

## 🔐 Security Considerations

1. **Input Validation**: All endpoints validate input
2. **Error Handling**: No sensitive data in error messages
3. **CORS**: Enabled for frontend access
4. **Rate Limiting**: Can be added to production

## 📊 Response Codes

| Code | Meaning |
|------|---------|
| 200  | OK - Request successful |
| 201  | Created - Resource created |
| 400  | Bad Request - Invalid input |
| 404  | Not Found - Resource doesn't exist |
| 500  | Server Error - Backend error |

---

For detailed API testing, use:
- [Postman](https://www.postman.com/)
- [Thunder Client](https://www.thunderclient.com/)
- VS Code REST Client Extension
