# Installation & Usage Guide

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- [ ] **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- [ ] **npm** (comes with Node.js)
- [ ] **Git** (optional, for cloning)
- [ ] **Code Editor** (VS Code recommended)

### Verify Installation

```bash
node --version    # Should show v14.x.x or higher
npm --version     # Should show 6.x.x or higher
mongod --version  # Should show v4.4.x or higher
```

---

## 🚀 Installation Methods

### Method 1: Automated Setup (Recommended for Windows)

1. **Navigate to project directory**
   ```bash
   cd e:\college\Factorymachinemanagementsystem
   ```

2. **Ensure MongoDB is running**
   ```bash
   net start MongoDB
   ```

3. **Run setup script**
   ```bash
   setup.bat
   ```

4. **Start the application**
   ```bash
   start.bat
   ```

### Method 2: Manual Setup (All Platforms)

#### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

**Expected packages:**
- express
- mongoose
- bcryptjs
- jsonwebtoken
- cors
- dotenv
- express-validator

#### Step 2: Install Frontend Dependencies

```bash
cd ../frontend
npm install
npm install -D tailwindcss postcss autoprefixer
```

**Expected packages:**
- react
- react-dom
- react-router-dom
- axios
- recharts
- tailwindcss

#### Step 3: Configure Environment Variables

**Backend (.env):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/factory_maintenance
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Frontend (.env):**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

#### Step 4: Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**Linux/Mac:**
```bash
sudo systemctl start mongod
# or
sudo service mongod start
```

**Verify MongoDB is running:**
```bash
mongosh
# or
mongo
```

#### Step 5: Seed Database

```bash
cd backend
npm run seed
```

**Expected output:**
```
MongoDB connected
Seed data created successfully!

Login credentials:
Admin: admin@factory.com / admin123
Technician: john@factory.com / tech123
```

#### Step 6: Start Backend Server

```bash
cd backend
npm run dev
```

**Expected output:**
```
Server running on port 5000
MongoDB connected successfully
```

**Backend should be accessible at:** http://localhost:5000

#### Step 7: Start Frontend (New Terminal)

```bash
cd frontend
npm start
```

**Expected output:**
```
Compiled successfully!
You can now view factory-maintenance-frontend in the browser.
Local: http://localhost:3000
```

**Browser should automatically open to:** http://localhost:3000

---

## 🎯 First Time Usage

### 1. Login

Navigate to http://localhost:3000 (should redirect to login)

**Admin Credentials:**
- Email: `admin@factory.com`
- Password: `admin123`

**Technician Credentials:**
- Email: `john@factory.com`
- Password: `tech123`

### 2. Explore Dashboard

After login, you'll see:
- 4 machine status cards
- Statistics (Total, Operational, Warning, Down)
- Active alerts section
- Machine grid with health indicators

### 3. Test Predictive Maintenance

**Scenario: Generate a Critical Alert**

1. Click on "WELD-004" machine card (or any machine)
2. Adjust sliders:
   - Temperature: 95°C
   - Vibration: 9 mm/s
   - Load: 98%
3. Click "Update Health Data"
4. Navigate to "Alerts" page
5. See newly generated critical alerts

### 4. Create Maintenance Task (Admin Only)

1. Go to "Maintenance" page
2. Click "+ Create Task"
3. Fill form:
   - Machine: Select any machine
   - Title: "Emergency repair"
   - Description: "Fix overheating issue"
   - Priority: Critical
4. Click "Create"
5. System auto-assigns available technician

### 5. Update Task Status

1. Find the task you created
2. Click "Start" button (status changes to "In Progress")
3. Click "Complete" button (status changes to "Completed")
4. Downtime is automatically calculated

### 6. View Analytics

1. Go to "Analytics" page
2. See charts:
   - Downtime by Machine (Bar Chart)
   - MTBF - Mean Time Between Failures (Line Chart)
   - MTTR - Mean Time To Repair (Bar Chart)
   - Alert Distribution (Pie Chart)
3. Review performance metrics table

---

## 🔧 Common Operations

### Adding a New Machine (Admin)

1. Navigate to "Machines" page
2. Click "+ Add Machine"
3. Fill form:
   - Machine ID: Unique identifier (e.g., "CNC-005")
   - Name: Descriptive name
   - Type: Machine category
   - Location: Physical location
   - Installation Date: Select date
4. Click "Create"

### Simulating Sensor Data

1. Go to machine detail page
2. Use sliders to adjust parameters
3. OR click "Simulate Random Data" for automatic values
4. Click "Update Health Data"
5. View updated health history chart

### Managing Technicians (Admin)

1. Go to "Technicians" page
2. View all technicians with skills
3. Toggle availability status
4. System uses this for auto-assignment

### Acknowledging Alerts

1. Go to "Alerts" page
2. Filter by status (Active/Acknowledged/Resolved)
3. Click "Acknowledge" on active alert
4. Click "Resolve" on acknowledged alert

---

## 📊 Understanding the Data

### Machine Status Colors

- 🟢 **Green (Operational)**: All parameters normal
- 🟡 **Yellow (Warning)**: One or more parameters exceed warning threshold
- 🔴 **Red (Down)**: One or more parameters exceed critical threshold
- 🔵 **Blue (Maintenance)**: Active maintenance in progress

### Alert Severity Levels

- **Critical**: Immediate action required (Red)
- **High**: Urgent attention needed (Orange)
- **Medium**: Monitor closely (Yellow)
- **Low**: Informational (Blue)

### Health Parameter Thresholds

**Temperature:**
- Normal: < 75°C
- Warning: 75-89°C
- Critical: ≥ 90°C

**Vibration:**
- Normal: < 5 mm/s
- Warning: 5-7.9 mm/s
- Critical: ≥ 8 mm/s

**Load:**
- Normal: < 85%
- Warning: 85-94%
- Critical: ≥ 95%

### Analytics Metrics

**MTBF (Mean Time Between Failures):**
- Average time between maintenance tasks
- Higher is better (more reliable)
- Measured in minutes

**MTTR (Mean Time To Repair):**
- Average time to complete maintenance
- Lower is better (faster repairs)
- Measured in minutes

**Downtime:**
- Total time machine was under maintenance
- Calculated from task start to completion
- Measured in minutes

---

## 🎨 UI Navigation Guide

### Navigation Bar

- **Dashboard**: Overview and statistics
- **Machines**: Machine list and management
- **Alerts**: Alert monitoring and management
- **Maintenance**: Task management
- **Technicians**: Technician management (Admin only)
- **Analytics**: Performance metrics and charts
- **User Info**: Shows logged-in user and role
- **Logout**: End session

### Role-Based Access

**Admin Can:**
- ✅ Create/Edit/Delete machines
- ✅ Create/Delete maintenance tasks
- ✅ Manage technicians
- ✅ View all pages
- ✅ Access all features

**Technician Can:**
- ✅ View machines and health data
- ✅ Update machine health
- ✅ Acknowledge/Resolve alerts
- ✅ Update task status (Start/Complete)
- ✅ View analytics
- ❌ Cannot create/delete machines
- ❌ Cannot access technician management

---

## 🐛 Troubleshooting

### Issue: MongoDB Connection Error

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod

# Verify
mongosh
```

### Issue: Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Find process using port
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <process_id> /F

# Or change port in backend/.env
PORT=5001
```

### Issue: Module Not Found

**Error:** `Cannot find module 'express'`

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue: Tailwind Styles Not Working

**Solution:**
```bash
cd frontend
npm install -D tailwindcss postcss autoprefixer
# Restart frontend server
```

### Issue: CORS Error

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Ensure backend is running on port 5000
- Check frontend .env has correct API URL
- Restart both servers

### Issue: JWT Token Invalid

**Error:** `Invalid token` or `Authentication required`

**Solution:**
- Logout and login again
- Clear localStorage in browser
- Check JWT_SECRET in backend .env

---

## 📱 Testing Scenarios

### Scenario 1: Complete Maintenance Workflow

1. Login as Admin
2. Create new machine (TEST-001)
3. Simulate high temperature (95°C)
4. Verify alert generation
5. Create maintenance task
6. Verify technician auto-assignment
7. Update task to "In Progress"
8. Complete task
9. View analytics for TEST-001

### Scenario 2: Multi-User Testing

1. Login as Admin (admin@factory.com)
2. Create maintenance task
3. Logout
4. Login as Technician (john@factory.com)
5. View assigned task
6. Start and complete task
7. View updated analytics

### Scenario 3: Alert Management

1. Navigate to machine detail
2. Set all parameters to critical levels
3. Update health data
4. Go to Alerts page
5. Acknowledge all alerts
6. Resolve acknowledged alerts
7. Filter by status

---

## 🔄 Resetting the System

### Reset Database

```bash
cd backend
npm run seed
```

This will:
- Clear all existing data
- Create fresh sample data
- Reset to initial state

### Clear Browser Data

1. Open browser DevTools (F12)
2. Go to Application tab
3. Clear localStorage
4. Refresh page

---

## 📞 Getting Help

### Check Logs

**Backend Logs:**
- Check terminal running backend server
- Look for error messages

**Frontend Logs:**
- Open browser DevTools (F12)
- Check Console tab
- Look for network errors

### Documentation

- **Setup Issues**: See QUICKSTART.md
- **API Questions**: See API_DOCUMENTATION.md
- **Architecture**: See ARCHITECTURE.md
- **Features**: See FEATURES_CHECKLIST.md

---

## 🎓 Learning Path

### Beginner
1. Explore dashboard
2. View machines and health data
3. Simulate sensor data
4. View alerts

### Intermediate
1. Create machines (Admin)
2. Create maintenance tasks
3. Update task status
4. View analytics

### Advanced
1. Understand predictive logic
2. Modify thresholds
3. Add new features
4. Deploy to production

---

## 🚀 Next Steps

After successful setup:

1. ✅ Explore all pages
2. ✅ Test with different roles
3. ✅ Simulate various scenarios
4. ✅ Review code structure
5. ✅ Customize for your needs
6. ✅ Deploy to production

---

## 📝 Quick Reference

### Default Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@factory.com | admin123 |
| Technician | john@factory.com | tech123 |
| Technician | sarah@factory.com | tech123 |
| Technician | mike@factory.com | tech123 |

### Default Ports

| Service | Port | URL |
|---------|------|-----|
| Frontend | 3000 | http://localhost:3000 |
| Backend | 5000 | http://localhost:5000 |
| MongoDB | 27017 | mongodb://localhost:27017 |

### Useful Commands

```bash
# Backend
npm run dev      # Start development server
npm run seed     # Seed database
npm start        # Start production server

# Frontend
npm start        # Start development server
npm run build    # Build for production
npm test         # Run tests
```

---

**Happy Coding! 🎉**

For more information, see README.md or other documentation files.
