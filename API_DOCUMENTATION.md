# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
```http
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "technician",
  "skills": ["mechanical", "electrical"],
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "technician",
    "skills": ["mechanical", "electrical"]
  }
}
```

### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "admin@factory.com",
  "password": "admin123"
}
```

---

## Machine Endpoints

### Get All Machines
```http
GET /machines
```

**Response:**
```json
[
  {
    "_id": "machine_id",
    "machineId": "CNC-001",
    "name": "CNC Milling Machine",
    "type": "CNC",
    "location": "Production Floor A",
    "status": "operational",
    "currentHealth": {
      "temperature": 65,
      "vibration": 3.2,
      "load": 70
    },
    "installationDate": "2020-01-15T00:00:00.000Z"
  }
]
```

### Create Machine (Admin Only)
```http
POST /machines
```

**Request Body:**
```json
{
  "machineId": "LATHE-005",
  "name": "Industrial Lathe",
  "type": "Lathe",
  "location": "Production Floor B",
  "installationDate": "2023-01-15"
}
```

### Update Machine Health
```http
POST /machines/:id/health
```

**Request Body:**
```json
{
  "temperature": 85,
  "vibration": 6.5,
  "load": 90,
  "source": "sensor"
}
```

**Response:**
```json
{
  "machine": { /* updated machine object */ },
  "alerts": [ /* generated alerts if any */ ]
}
```

---

## Alert Endpoints

### Get Alerts
```http
GET /alerts?status=active&severity=critical&machineId=machine_id
```

**Query Parameters:**
- `status`: active | acknowledged | resolved
- `severity`: low | medium | high | critical
- `machineId`: Filter by machine

**Response:**
```json
[
  {
    "_id": "alert_id",
    "machineId": {
      "machineId": "CNC-001",
      "name": "CNC Milling Machine"
    },
    "type": "temperature",
    "severity": "critical",
    "message": "Critical temperature detected: 95°C exceeds safe limit",
    "value": 95,
    "threshold": 90,
    "status": "active",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

### Acknowledge Alert
```http
PATCH /alerts/:id/acknowledge
```

### Resolve Alert
```http
PATCH /alerts/:id/resolve
```

---

## Maintenance Task Endpoints

### Get Tasks
```http
GET /maintenance?status=in_progress&machineId=machine_id&assignedTo=tech_id
```

**Response:**
```json
[
  {
    "_id": "task_id",
    "machineId": { /* machine object */ },
    "assignedTo": { /* technician object */ },
    "title": "Inspect cooling system",
    "description": "Check coolant levels",
    "priority": "high",
    "status": "in_progress",
    "startedAt": "2024-01-15T09:00:00.000Z",
    "downtime": 0
  }
]
```

### Create Task (Admin Only)
```http
POST /maintenance
```

**Request Body:**
```json
{
  "machineId": "machine_id",
  "assignedTo": "technician_id",
  "title": "Routine maintenance",
  "description": "Quarterly maintenance check",
  "priority": "medium",
  "scheduledDate": "2024-01-20T08:00:00.000Z"
}
```

### Update Task Status
```http
PATCH /maintenance/:id/status
```

**Request Body:**
```json
{
  "status": "completed",
  "notes": "Replaced worn parts"
}
```

---

## Technician Endpoints

### Get All Technicians
```http
GET /technicians
```

### Auto-Assign Technician
```http
POST /technicians/auto-assign
```

**Request Body:**
```json
{
  "requiredSkills": ["mechanical", "electrical"]
}
```

**Response:**
```json
{
  "_id": "tech_id",
  "name": "John Smith",
  "email": "john@factory.com",
  "skills": ["mechanical", "electrical"],
  "isAvailable": true
}
```

---

## Analytics Endpoints

### Get Analytics
```http
GET /analytics?startDate=2024-01-01&endDate=2024-01-31&machineId=machine_id
```

**Response:**
```json
{
  "machineAnalytics": [
    {
      "machineId": "CNC-001",
      "name": "CNC Milling Machine",
      "type": "CNC",
      "totalDowntime": 240,
      "taskCount": 5,
      "mtbf": 1440,
      "mttr": 48
    }
  ],
  "alertStatistics": [
    { "_id": "critical", "count": 3 },
    { "_id": "high", "count": 7 }
  ],
  "summary": {
    "totalMachines": 4,
    "totalDowntime": 480,
    "totalTasks": 12
  }
}
```

---

## Health Log Endpoints

### Get Health Logs
```http
GET /health-logs?machineId=machine_id&startDate=2024-01-01&endDate=2024-01-31&limit=100
```

**Response:**
```json
[
  {
    "_id": "log_id",
    "machineId": { /* machine object */ },
    "temperature": 65,
    "vibration": 3.2,
    "load": 70,
    "timestamp": "2024-01-15T10:00:00.000Z",
    "source": "sensor"
  }
]
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "message": "Authentication required"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Error message"
}
```
