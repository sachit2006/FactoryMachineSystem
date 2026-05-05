# Factory Machine Maintenance Management System - Architecture Overview

## 🏗️ System Architecture

### High-Level Architecture
```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │         │                 │         │                 │
│  React Frontend │ ◄─────► │  Express API    │ ◄─────► │    MongoDB      │
│  (Port 3000)    │  HTTP   │  (Port 5000)    │  ODM    │   Database      │
│                 │  REST   │                 │ Mongoose│                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

---

## 📦 Component Architecture

### Backend (Clean Architecture)

```
backend/
├── src/
│   ├── config/              # Configuration Layer
│   │   └── database.js      # MongoDB connection
│   │
│   ├── models/              # Data Layer (Entities)
│   │   ├── User.js          # User/Technician entity
│   │   ├── Machine.js       # Machine entity
│   │   ├── HealthLog.js     # Health monitoring entity
│   │   ├── Alert.js         # Alert entity
│   │   └── MaintenanceTask.js # Task entity
│   │
│   ├── controllers/         # Business Logic Layer
│   │   ├── authController.js
│   │   ├── machineController.js
│   │   ├── healthLogController.js
│   │   ├── alertController.js
│   │   ├── technicianController.js
│   │   ├── maintenanceController.js
│   │   └── analyticsController.js
│   │
│   ├── routes/              # API Layer (Interface)
│   │   ├── authRoutes.js
│   │   ├── machineRoutes.js
│   │   ├── healthLogRoutes.js
│   │   ├── alertRoutes.js
│   │   ├── technicianRoutes.js
│   │   ├── maintenanceRoutes.js
│   │   └── analyticsRoutes.js
│   │
│   ├── middleware/          # Cross-cutting Concerns
│   │   └── auth.js          # JWT authentication & authorization
│   │
│   ├── utils/               # Utilities & Business Rules
│   │   ├── predictiveMaintenance.js  # Threshold logic
│   │   └── seed.js          # Database seeding
│   │
│   └── server.js            # Application entry point
```

### Frontend (Component-Based Architecture)

```
frontend/
├── src/
│   ├── components/          # Reusable UI Components
│   │   ├── Navbar.js        # Navigation component
│   │   ├── MachineCard.js   # Machine display card
│   │   └── ProtectedRoute.js # Route guard
│   │
│   ├── pages/               # Route Pages (Views)
│   │   ├── Login.js         # Authentication page
│   │   ├── Dashboard.js     # Main dashboard
│   │   ├── Machines.js      # Machine list
│   │   ├── MachineDetail.js # Machine details & sensor sim
│   │   ├── Alerts.js        # Alert management
│   │   ├── Maintenance.js   # Task management
│   │   ├── Technicians.js   # Technician management
│   │   └── Analytics.js     # Analytics dashboard
│   │
│   ├── context/             # Global State Management
│   │   └── AuthContext.js   # Authentication state
│   │
│   ├── services/            # API Communication Layer
│   │   └── api.js           # Axios instance with interceptors
│   │
│   ├── App.js               # Root component with routing
│   └── index.js             # Application entry point
```

---

## 🔄 Data Flow

### 1. Authentication Flow
```
User Login → Frontend → POST /api/auth/login → Backend validates
→ JWT generated → Stored in localStorage → Attached to all requests
```

### 2. Machine Health Monitoring Flow
```
Sensor Data → POST /machines/:id/health → Predictive Analysis
→ Threshold Check → Alert Generation (if needed) → Update Machine Status
→ Store Health Log → Return Response
```

### 3. Predictive Maintenance Flow
```
Health Data Received → analyzeMachineHealth()
→ Compare with THRESHOLDS
→ Generate Alerts (severity based on threshold)
→ Update Machine Status (operational/warning/down)
→ Store Alerts in Database
```

### 4. Task Assignment Flow
```
Create Task → Auto-assign Technician
→ Find available technicians with matching skills
→ Select best match → Mark technician unavailable
→ Create task with assignment
```

---

## 🗄️ Database Schema

### Collections

#### Users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: Enum['admin', 'technician'],
  skills: [String],
  isAvailable: Boolean,
  phone: String,
  timestamps
}
```

#### Machines
```javascript
{
  _id: ObjectId,
  machineId: String (unique),
  name: String,
  type: String,
  location: String,
  installationDate: Date,
  status: Enum['operational', 'maintenance', 'down', 'warning'],
  currentHealth: {
    temperature: Number,
    vibration: Number,
    load: Number
  },
  specifications: {
    manufacturer: String,
    model: String,
    serialNumber: String
  },
  timestamps
}
```

#### HealthLogs
```javascript
{
  _id: ObjectId,
  machineId: ObjectId (ref: Machine),
  temperature: Number,
  vibration: Number,
  load: Number,
  timestamp: Date,
  source: Enum['manual', 'sensor'],
  timestamps
}
```

#### Alerts
```javascript
{
  _id: ObjectId,
  machineId: ObjectId (ref: Machine),
  type: Enum['temperature', 'vibration', 'load', 'critical'],
  severity: Enum['low', 'medium', 'high', 'critical'],
  message: String,
  value: Number,
  threshold: Number,
  status: Enum['active', 'acknowledged', 'resolved'],
  acknowledgedBy: ObjectId (ref: User),
  acknowledgedAt: Date,
  timestamps
}
```

#### MaintenanceTasks
```javascript
{
  _id: ObjectId,
  machineId: ObjectId (ref: Machine),
  alertId: ObjectId (ref: Alert),
  assignedTo: ObjectId (ref: User),
  title: String,
  description: String,
  priority: Enum['low', 'medium', 'high', 'critical'],
  status: Enum['assigned', 'in_progress', 'completed', 'cancelled'],
  scheduledDate: Date,
  startedAt: Date,
  completedAt: Date,
  notes: String,
  downtime: Number (minutes),
  timestamps
}
```

---

## 🔐 Security Implementation

### Authentication
- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: Signed with secret key, 7-day expiration
- **Token Storage**: localStorage (frontend)
- **Token Transmission**: Authorization header (Bearer token)

### Authorization
- **Middleware**: auth.js validates JWT and attaches user
- **Role-Based Access**: authorize() middleware checks user role
- **Protected Routes**: Frontend ProtectedRoute component
- **Admin-Only Actions**: Machine CRUD, Task creation, Technician management

---

## 📊 Predictive Maintenance Algorithm

### Threshold Configuration
```javascript
THRESHOLDS = {
  temperature: { warning: 75°C, critical: 90°C },
  vibration: { warning: 5 mm/s, critical: 8 mm/s },
  load: { warning: 85%, critical: 95% }
}
```

### Analysis Logic
1. **Data Collection**: Receive health parameters
2. **Threshold Comparison**: Check each parameter against limits
3. **Severity Determination**:
   - Critical: Value ≥ critical threshold
   - High: Value ≥ warning threshold
   - Medium/Low: Based on parameter type
4. **Alert Generation**: Create alert records in database
5. **Status Update**: Update machine status based on highest severity
6. **Notification**: Display alerts on dashboard

### Machine Status Logic
```
All parameters normal → operational
Any parameter ≥ warning → warning
Any parameter ≥ critical → down
Active maintenance task → maintenance
```

---

## 📈 Analytics Calculations

### MTBF (Mean Time Between Failures)
```
MTBF = Σ(time between consecutive task completions) / (number of tasks - 1)
```

### MTTR (Mean Time To Repair)
```
MTTR = Σ(downtime per task) / number of tasks
```

### Downtime
```
Downtime = completedAt - startedAt (in minutes)
```

---

## 🎨 UI/UX Design Patterns

### Color Coding
- **Green**: Operational, Available, Success
- **Yellow**: Warning, In Progress
- **Red**: Critical, Down, Error
- **Blue**: Information, Assigned
- **Gray**: Inactive, Cancelled

### Responsive Breakpoints
- **Mobile**: < 768px (1 column)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: > 1024px (3 columns)

### Component Patterns
- **Cards**: Primary content containers
- **Badges**: Status indicators
- **Modals**: Forms and dialogs
- **Charts**: Data visualization

---

## 🚀 Performance Optimizations

### Backend
- **Database Indexing**: machineId, timestamp, status fields
- **Aggregation Pipelines**: Efficient analytics queries
- **Lean Queries**: Return plain objects when possible

### Frontend
- **Code Splitting**: Route-based lazy loading
- **Memoization**: React.memo for expensive components
- **Debouncing**: Sensor data updates
- **Pagination**: Limit query results

---

## 🧪 Testing Strategy

### Backend Testing
- Unit tests for controllers
- Integration tests for API endpoints
- Database seeding for consistent test data

### Frontend Testing
- Component unit tests
- Integration tests for user flows
- E2E tests for critical paths

### Manual Testing Checklist
- [ ] User authentication (login/logout)
- [ ] Machine CRUD operations
- [ ] Sensor data simulation
- [ ] Alert generation and acknowledgment
- [ ] Task lifecycle (assigned → in progress → completed)
- [ ] Technician auto-assignment
- [ ] Analytics calculations
- [ ] Role-based access control

---

## 🔄 Future Scalability

### Horizontal Scaling
- Load balancer for multiple backend instances
- MongoDB replica sets for high availability
- Redis for session management and caching

### Microservices Migration
- Auth Service
- Machine Service
- Alert Service
- Analytics Service
- Notification Service

### Real-time Features
- WebSocket for live updates
- MQTT for IoT sensor integration
- Server-Sent Events for notifications

---

## 📝 Development Best Practices

### Code Organization
- **Separation of Concerns**: Clear layer boundaries
- **DRY Principle**: Reusable components and utilities
- **Naming Conventions**: Descriptive, consistent names
- **Error Handling**: Try-catch blocks, proper error messages

### Git Workflow
- Feature branches
- Descriptive commit messages
- Pull request reviews
- Semantic versioning

### Documentation
- Inline comments for complex logic
- API documentation
- README with setup instructions
- Architecture diagrams

---

## 🎯 Key Features Summary

1. **Machine Management**: Full CRUD with health tracking
2. **Predictive Maintenance**: Threshold-based alert system
3. **Task Management**: Complete lifecycle with auto-assignment
4. **Analytics**: MTBF, MTTR, downtime visualization
5. **Authentication**: JWT with role-based access
6. **Sensor Simulation**: Test without hardware
7. **Responsive UI**: Works on all devices
8. **Real-time Updates**: Dashboard reflects current state

---

**Built with Industry 4.0 principles and clean architecture patterns.**
