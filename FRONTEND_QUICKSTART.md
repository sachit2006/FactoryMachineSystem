# Frontend Quick Start Guide

## 🚀 Get Started in 2 Minutes

### Step 1: Install Dependencies

```bash
cd frontend
npm install
npm install -D tailwindcss postcss autoprefixer
```

### Step 2: Start Development Server

```bash
npm start
```

Browser will open at `http://localhost:3000`

### Step 3: Explore the UI

**Demo Login Credentials:**
- Admin: `admin@factory.com` / `admin123`
- Technician: `john@factory.com` / `tech123`

---

## 📱 Pages to Review

### 1. Dashboard (/)
- Machine statistics overview
- Active alerts display
- Machine grid with health status

### 2. Machines (/machines)
- Machine cards in grid layout
- Add machine button (Admin only)
- Click any card to view details

### 3. Machine Detail (/machines/:id)
- Sensor simulation sliders
- Health history chart
- Update health data button

### 4. Alerts (/alerts)
- Filter tabs (Active, Acknowledged, Resolved)
- Severity badges
- Acknowledge/Resolve actions

### 5. Maintenance (/maintenance)
- Task cards with status
- Create task modal (Admin)
- Start/Complete buttons

### 6. Technicians (/technicians) - Admin Only
- Technician cards with skills
- Availability toggle

### 7. Analytics (/analytics)
- MTBF, MTTR charts
- Downtime visualization
- Performance metrics table

---

## 🎨 UI Features to Review

### Responsive Design
- ✅ Mobile-friendly (< 768px)
- ✅ Tablet-optimized (768px - 1024px)
- ✅ Desktop-enhanced (> 1024px)

### Visual Elements
- ✅ Color-coded status badges
- ✅ Interactive charts (Recharts)
- ✅ Health parameter bars
- ✅ Modal forms
- ✅ Loading states

### Navigation
- ✅ Role-based menu items
- ✅ Active page highlighting
- ✅ User info display
- ✅ Logout functionality

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <process_id> /F
```

### Module Not Found
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Tailwind Styles Not Working
```bash
npm install -D tailwindcss postcss autoprefixer
# Restart server
```

---

## 📊 Component Structure

```
frontend/src/
├── components/
│   ├── Navbar.js           # Navigation bar
│   ├── MachineCard.js      # Machine display card
│   └── ProtectedRoute.js   # Route guard
├── pages/
│   ├── Login.js            # Authentication
│   ├── Dashboard.js        # Main dashboard
│   ├── Machines.js         # Machine list
│   ├── MachineDetail.js    # Machine details
│   ├── Alerts.js           # Alert management
│   ├── Maintenance.js      # Task management
│   ├── Technicians.js      # Technician management
│   └── Analytics.js        # Analytics dashboard
├── context/
│   └── AuthContext.js      # Auth state
├── services/
│   └── api.js              # API service
└── App.js                  # Main app
```

---

## 🎯 Review Checklist

### Visual Design
- [ ] Check responsive layout on different screen sizes
- [ ] Verify color-coded status indicators
- [ ] Test navigation between pages
- [ ] Review chart visualizations

### Functionality
- [ ] Login with different roles
- [ ] Navigate through all pages
- [ ] Test modal forms
- [ ] Check role-based access (Admin vs Technician)

### User Experience
- [ ] Smooth transitions
- [ ] Intuitive navigation
- [ ] Clear visual hierarchy
- [ ] Consistent design language

---

## 💡 Key Features

1. **Dashboard**: Real-time machine status overview
2. **Machine Cards**: Color-coded health indicators
3. **Sensor Simulation**: Interactive sliders for testing
4. **Charts**: MTBF, MTTR, downtime visualizations
5. **Role-Based UI**: Different views for Admin/Technician
6. **Responsive**: Works on all devices

---

## 📞 Need Help?

- Check `README_FRONTEND.md` for detailed documentation
- Review component files in `src/pages/` and `src/components/`
- Inspect Tailwind classes in `src/index.css`

---

**Frontend is ready for review! 🎉**
