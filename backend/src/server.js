require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const seedData = require('./config/seed');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/machines', require('./routes/machineRoutes'));
app.use('/api/alerts', require('./routes/alertRoutes'));
app.use('/api/maintenance', require('./routes/maintenanceRoutes'));
app.use('/api/technicians', require('./routes/technicianRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();
  await seedData();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})();
