const express = require('express');
const app = express();
const testRoutes = require('./routes/test.routes');
const timesheetRoutes = require('./routes/timesheet.routes')
const authRoutes = require('./routes/auth.routes');
const reportRoutes = require('./routes/report.routes');
const projectRoutes = require('./routes/project.routes');
const taskRoutes = require('./routes/task.routes');
const budgetRoutes = require('./routes/budget.routes');

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/timesheets',timesheetRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/budget', budgetRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});


app.use('/api', testRoutes);


module.exports = app;
