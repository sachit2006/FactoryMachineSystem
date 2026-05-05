# Factory Machine Maintenance Management System - Frontend

A modern React-based dashboard for factory machine maintenance management with predictive maintenance visualization and analytics.

## 🚀 Frontend Features

### Core UI Components
- **Dashboard**: Overview with machine statistics and active alerts
- **Machine Management**: Grid view with health status cards
- **Machine Detail**: Health monitoring with sensor simulation
- **Alerts Management**: Filter and manage maintenance alerts
- **Maintenance Tasks**: Task lifecycle management interface
- **Technicians**: Technician management dashboard (Admin only)
- **Analytics**: MTBF, MTTR, and downtime visualizations

### Technical Features
- React 18 with Hooks
- Tailwind CSS for responsive design
- React Router v6 for navigation
- Recharts for data visualization
- Context API for state management
- Role-based UI rendering
- Protected routes with authentication guards

## 📁 Frontend Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js              # Navigation with role-based menu
│   │   ├── MachineCard.js         # Machine display with health bars
│   │   └── ProtectedRoute.js      # Route guard component
│   ├── context/
│   │   └── AuthContext.js         # Authentication state management
│   ├── pages/
│   │   ├── Login.js               # Authentication page
│   │   ├── Dashboard.js           # Main dashboard
│   │   ├── Machines.js            # Machine list
│   │   ├── MachineDetail.js       # Machine details & sensor simulation
│   │   ├── Alerts.js              # Alert management
│   │   ├── Maintenance.js         # Task management
│   │   ├── Technicians.js         # Technician management
│   │   └── Analytics.js           # Analytics dashboard
│   ├── services/
│   │   └── api.js                 # API service layer
│   ├── App.js                     # Main app with routing
│   ├── index.css                  # Tailwind styles
│   └── index.js                   # Entry point
├── .env
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

## 🛠️ Tech Stack

- **Framework**: React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Charts**: Recharts
- **State Management**: Context API

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 🔧 Installation

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
npm install -D tailwindcss postcss autoprefixer
```

### 3. Configure Environment
Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Start Development Server
```bash
npm start
```

Application runs on: http://localhost:3000

### Build for Production
```bash
npm run build
```

## 👤 Demo Credentials (for UI demonstration)

### Admin Account
- **Email**: admin@factory.com
- **Password**: admin123
- **Access**: Full UI access including machine and technician management

### Technician Account
- **Email**: john@factory.com
- **Password**: tech123
- **Access**: Limited UI access (view machines, alerts, tasks)

## 🎨 UI Features

### Dashboard
- Machine statistics cards (Total, Operational, Warning, Down)
- Active alerts display
- Machine grid with health indicators
- Quick navigation to detailed views

### Machine Cards
- Color-coded status (Green: Operational, Yellow: Warning, Red: Down)
- Health parameter bars (Temperature, Vibration, Load)
- Click to view details

### Machine Detail Page
- Interactive sensor simulation sliders
- "Simulate Random Data" button
- "Update Health Data" button
- Health history line chart
- Machine specifications

### Alerts Page
- Filter by status (Active, Acknowledged, Resolved)
- Severity badges (Critical, High, Medium, Low)
- Acknowledge and resolve actions
- Timestamp and machine information

### Maintenance Page
- Task cards with priority and status
- Create new task modal (Admin only)
- Update task status (Start, Complete)
- Machine and technician details

### Technicians Page (Admin Only)
- Technician cards with skills
- Availability status toggle
- Contact information

### Analytics Dashboard
- Downtime bar chart
- MTBF line chart
- MTTR bar chart
- Alert distribution pie chart
- Performance metrics table

## 🎨 Design System

### Color Coding
- **Green**: Operational, Available, Success
- **Yellow**: Warning, In Progress
- **Red**: Critical, Down, Error
- **Blue**: Information, Assigned

### Responsive Breakpoints
- **Mobile**: < 768px (1 column)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: > 1024px (3 columns)

## 📱 Pages Overview

### 1. Login Page
- Email and password inputs
- Demo credentials display
- Error handling
- Gradient background

### 2. Dashboard
- Statistics overview
- Active alerts section
- Machine grid
- Real-time status updates

### 3. Machines
- Grid layout of machine cards
- Add machine button (Admin)
- Click to view details
- Health status indicators

### 4. Machine Detail
- Machine information
- Sensor simulation controls
- Health history chart
- Back navigation

### 5. Alerts
- Tabbed filtering (Active, Acknowledged, Resolved)
- Alert cards with severity
- Action buttons
- Timestamp display

### 6. Maintenance
- Task list with filters
- Create task modal (Admin)
- Status update buttons
- Priority indicators

### 7. Technicians (Admin Only)
- Technician cards
- Skills display
- Availability toggle
- Contact information

### 8. Analytics
- Summary statistics
- Multiple chart types
- Performance table
- Responsive charts

## 🔐 Authentication Flow

1. User enters credentials on Login page
2. AuthContext manages authentication state
3. Token stored in localStorage
4. ProtectedRoute guards private pages
5. Navbar shows user info and role
6. Role-based UI rendering

## 🎯 Component Hierarchy

```
App
├── AuthProvider (Context)
│   ├── Login (Public)
│   └── ProtectedRoute
│       ├── Navbar
│       ├── Dashboard
│       ├── Machines
│       │   └── MachineCard (Component)
│       ├── MachineDetail
│       ├── Alerts
│       ├── Maintenance
│       ├── Technicians (Admin Only)
│       └── Analytics
```

## 📊 Data Visualization

### Charts Implemented
- **Line Chart**: Health trends, MTBF
- **Bar Chart**: Downtime, MTTR
- **Pie Chart**: Alert distribution
- **Progress Bars**: Health parameters

### Chart Features
- Interactive tooltips
- Responsive sizing
- Color-coded data
- Legend display
- Grid lines

## 🎨 Tailwind CSS Classes

### Custom Classes (index.css)
- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary action button
- `.btn-danger` - Danger/delete button
- `.card` - Content card container
- `.input-field` - Form input styling
- `.badge` - Status badge

## 🔄 State Management

### AuthContext
- User authentication state
- Login/logout functions
- Role checking (isAdmin)
- Token management

### Local State
- Component-specific data
- Form inputs
- Loading states
- Error messages

## 📱 Responsive Design

### Mobile (< 768px)
- Single column layout
- Stacked navigation
- Touch-friendly buttons
- Simplified charts

### Tablet (768px - 1024px)
- Two column grid
- Compact navigation
- Medium-sized charts

### Desktop (> 1024px)
- Three column grid
- Full navigation menu
- Large interactive charts

## 🚀 Build & Deployment

### Development Build
```bash
npm start
```

### Production Build
```bash
npm run build
```

### Deployment Options
- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **GitHub Pages**: Configure in package.json
- **AWS S3**: Upload build folder

## 📝 Environment Variables

```env
REACT_APP_API_URL=http://localhost:5000/api
```

For production, update with your API URL.

## 🎓 Learning Outcomes

This frontend demonstrates:
- React 18 with modern hooks
- Tailwind CSS responsive design
- React Router v6 navigation
- Context API state management
- Protected routes implementation
- Role-based UI rendering
- Data visualization with Recharts
- Form handling and validation
- API integration with Axios
- Component composition

## 📞 Support

For frontend-specific questions:
- Check component files in `src/pages/` and `src/components/`
- Review Tailwind classes in `src/index.css`
- Inspect routing in `src/App.js`
- Check state management in `src/context/AuthContext.js`

---

## 🎉 Frontend Status: COMPLETE

All UI components implemented and ready for review:
- ✅ 8 Interactive pages
- ✅ 3 Reusable components
- ✅ Responsive design
- ✅ Role-based access
- ✅ Data visualization
- ✅ Authentication flow

**Note**: This is the frontend-only version for today's review. Backend integration will be added later.

---

**Built with React, Tailwind CSS, and modern web development practices.**
