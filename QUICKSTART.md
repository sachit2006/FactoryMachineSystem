# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd frontend
npm install
npm install -D tailwindcss postcss autoprefixer
```

### Step 2: Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**Linux/Mac:**
```bash
sudo systemctl start mongod
```

### Step 3: Seed Database

```bash
cd backend
npm run seed
```

Expected output:
```
MongoDB connected
Seed data created successfully!

Login credentials:
Admin: admin@factory.com / admin123
Technician: john@factory.com / tech123
```

### Step 4: Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB connected successfully
```

### Step 5: Start Frontend (New Terminal)

```bash
cd frontend
npm start
```

Browser will open at `http://localhost:3000`

### Step 6: Login

Use these credentials:
- **Admin**: admin@factory.com / admin123
- **Technician**: john@factory.com / tech123

---

## 🎯 Quick Feature Tour

### 1. Dashboard
- View all machines with health status
- See active alerts
- Monitor ongoing maintenance tasks

### 2. Test Predictive Maintenance
1. Click on any machine card
2. Adjust temperature slider to 95°C
3. Click "Update Health Data"
4. Navigate to Alerts page
5. See critical alert generated

### 3. Create Maintenance Task (Admin Only)
1. Go to Maintenance page
2. Click "+ Create Task"
3. Select machine and fill details
4. System auto-assigns available technician

### 4. View Analytics
1. Go to Analytics page
2. See MTBF, MTTR charts
3. View downtime by machine
4. Check alert distribution

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongosh
# or
mongo
```

### Port Already in Use
Change port in `backend/.env`:
```env
PORT=5001
```

Update frontend `.env`:
```env
REACT_APP_API_URL=http://localhost:5001/api
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📱 Testing Workflow

### Complete Test Scenario

1. **Login as Admin** (admin@factory.com / admin123)

2. **Add New Machine**
   - Go to Machines → Add Machine
   - Fill: ID=TEST-001, Name=Test Machine, Type=CNC, Location=Floor A

3. **Simulate Sensor Data**
   - Click on TEST-001 machine
   - Set Temperature=95, Vibration=9, Load=98
   - Click "Update Health Data"

4. **Check Alert Generation**
   - Go to Alerts page
   - See critical alerts for TEST-001

5. **Create Maintenance Task**
   - Go to Maintenance → Create Task
   - Select TEST-001, add title and description
   - System assigns available technician

6. **Update Task Status**
   - Click "Start" on the task
   - Click "Complete" when done

7. **View Analytics**
   - Go to Analytics
   - See updated downtime and MTTR for TEST-001

---

## 🎨 UI Components Overview

### Machine Card
- Shows machine name, ID, type, location
- Color-coded status badge
- Health parameter bars (temperature, vibration, load)

### Alert Card
- Severity badge (critical, high, medium, low)
- Machine information
- Alert message and threshold values
- Action buttons (Acknowledge, Resolve)

### Task Card
- Priority and status badges
- Machine and technician details
- Action buttons (Start, Complete)

---

## 📊 Sample Data Included

- **4 Machines**: CNC, Press, Lathe, Welder
- **3 Technicians**: With different skills
- **1 Admin User**: Full access
- **Health Logs**: 40 historical records
- **Alerts**: 2 active alerts
- **Tasks**: 3 maintenance tasks in different states

---

## 🔐 Role-Based Access

### Admin Can:
- Create/edit/delete machines
- Create/delete maintenance tasks
- Manage technicians
- View all analytics

### Technician Can:
- View machines and health data
- Acknowledge and resolve alerts
- Update task status (Start/Complete)
- View analytics

---

## 💡 Tips

1. **Sensor Simulation**: Use "Simulate Random Data" button for quick testing
2. **Threshold Testing**: Set temperature > 90°C to trigger critical alerts
3. **Auto-Assignment**: System picks best technician based on skills
4. **Real-time Updates**: Refresh pages to see latest data
5. **Mobile Responsive**: Test on different screen sizes

---

## 📞 Need Help?

- Check README.md for detailed documentation
- Review API_DOCUMENTATION.md for endpoint details
- Inspect browser console for errors
- Check backend terminal for API logs

---

**Happy Testing! 🎉**
