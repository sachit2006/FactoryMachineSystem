# Factory Machine Maintenance Management System

⚠️ **FRONTEND ONLY VERSION - For Today's Review**

A modern React-based dashboard for factory machine maintenance management with predictive maintenance visualization.

**Note**: This version contains only the frontend for UI/UX review. Backend integration will be added after frontend approval.

## 🚀 Features

### Core Functionality
- **Machine Management**: CRUD operations with real-time health status tracking
- **Health Monitoring**: Historical logs with temperature, vibration, and load parameters
- **Predictive Maintenance**: Threshold-based alert system with severity levels
- **Technician Management**: Auto-assignment based on skills and availability
- **Task Lifecycle**: Assigned → In Progress → Completed workflow
- **Analytics Dashboard**: MTBF, MTTR, and downtime visualization

### Technical Features
- JWT-based authentication with role-based access control (Admin/Technician)
- RESTful API architecture
- Real-time sensor data simulation
- Responsive dashboard UI with Tailwind CSS
- Interactive charts using Recharts
- MongoDB for data persistence

## 📁 Project Structure

```
Factorymachinemanagementsystem/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Authentication & authorization
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API endpoints
│   │   ├── utils/           # Predictive maintenance logic & seed data
│   │   └── server.js        # Express server entry point
│   ├── .env                 # Environment variables
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/      # Reusable UI components
    │   ├── context/         # Authentication context
    │   ├── pages/           # Route pages
    │   ├── services/        # API service layer
    │   ├── App.js           # Main app component
    │   └── index.js         # Entry point
    ├── .env                 # Frontend environment variables
    └── package.json
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcryptjs for password hashing

### Frontend
- **Framework**: React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Charts**: Recharts

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
cd e:\college\Factorymachinemanagementsystem
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Configure environment variables in `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/factory_maintenance
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init
```

Configure environment variables in `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Database Setup

Ensure MongoDB is running:
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

Seed the database with sample data:
```bash
cd backend
npm run seed
```

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend Development Server
```bash
cd frontend
npm start
# App runs on http://localhost:3000
```

## 👤 Default Login Credentials

### Admin Account
- **Email**: admin@factory.com
- **Password**: admin123
- **Access**: Full system access including machine and technician management

### Technician Account
- **Email**: john@factory.com
- **Password**: tech123
- **Access**: View machines, acknowledge alerts, update task status

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Machines
- `GET /api/machines` - Get all machines
- `POST /api/machines` - Create machine (Admin only)
- `GET /api/machines/:id` - Get machine details
- `PUT /api/machines/:id` - Update machine (Admin only)
- `DELETE /api/machines/:id` - Delete machine (Admin only)
- `POST /api/machines/:id/health` - Update machine health data

### Health Logs
- `GET /api/health-logs` - Get health logs (with filters)
- `POST /api/health-logs` - Create health log

### Alerts
- `GET /api/alerts` - Get alerts (with filters)
- `PATCH /api/alerts/:id/acknowledge` - Acknowledge alert
- `PATCH /api/alerts/:id/resolve` - Resolve alert

### Maintenance Tasks
- `GET /api/maintenance` - Get maintenance tasks
- `POST /api/maintenance` - Create task (Admin only)
- `PATCH /api/maintenance/:id/status` - Update task status
- `DELETE /api/maintenance/:id` - Delete task (Admin only)

### Technicians
- `GET /api/technicians` - Get all technicians
- `GET /api/technicians/:id` - Get technician details
- `PUT /api/technicians/:id` - Update technician (Admin only)
- `POST /api/technicians/auto-assign` - Auto-assign technician

### Analytics
- `GET /api/analytics` - Get analytics data (MTBF, MTTR, downtime)

## 🔍 Predictive Maintenance Logic

The system implements threshold-based predictive maintenance:

### Thresholds
```javascript
Temperature:
  - Warning: 75°C
  - Critical: 90°C

Vibration:
  - Warning: 5 mm/s
  - Critical: 8 mm/s

Load:
  - Warning: 85%
  - Critical: 95%
```

### Alert Generation Process
1. Health data is received (manual or simulated sensor)
2. Values are compared against thresholds
3. Alerts are generated for threshold violations
4. Machine status is updated based on severity
5. Notifications are displayed on dashboard

### Machine Status Updates
- **Operational**: All parameters within normal range
- **Warning**: One or more parameters exceed warning threshold
- **Down**: One or more parameters exceed critical threshold
- **Maintenance**: Active maintenance task in progress

## 📈 Analytics Metrics

### MTBF (Mean Time Between Failures)
Average time between completed maintenance tasks, indicating machine reliability.

### MTTR (Mean Time To Repair)
Average downtime per maintenance task, measuring repair efficiency.

### Downtime Analysis
Total downtime per machine calculated from maintenance task durations.

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Dashboard reflects current machine status
- **Interactive Charts**: Visualize trends and patterns
- **Color-coded Status**: Quick visual identification of issues
- **Sensor Simulation**: Test predictive maintenance without hardware

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control
- Protected API routes
- Automatic token refresh handling

## 🚢 Deployment

### Backend Deployment (Example: Heroku)
```bash
cd backend
heroku create factory-maintenance-api
heroku addons:create mongolab
git push heroku main
```

### Frontend Deployment (Example: Vercel)
```bash
cd frontend
npm run build
vercel --prod
```

### Environment Variables for Production
Update `.env` files with production URLs and secure secrets.

## 🧪 Testing

### Manual Testing
1. Login with admin credentials
2. Create a new machine
3. Simulate sensor data with high values
4. Verify alert generation
5. Create maintenance task
6. Update task status through lifecycle
7. View analytics dashboard

### Sensor Simulation
1. Navigate to machine detail page
2. Use sliders to adjust health parameters
3. Click "Simulate Random Data" for automated testing
4. Click "Update Health Data" to trigger predictive analysis

## 📝 Future Enhancements

- Real IoT sensor integration (MQTT/WebSocket)
- Email/SMS notifications for critical alerts
- Machine learning for failure prediction
- Mobile app for technicians
- Advanced reporting and export features
- Multi-language support
- Dark mode theme

## 🤝 Contributing

This is an educational project. Feel free to fork and enhance!

## 📄 License

MIT License - Free to use for educational purposes

## 👨‍💻 Author

Built as an Industry 4.0 solution demonstration

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Note**: This system simulates IoT sensor data for demonstration purposes. For production use, integrate with actual industrial sensors and implement additional security measures.
