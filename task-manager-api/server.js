const express = require('express');
const app = express();
const taskRoutes = require('./routes/taskRoutes');

// Import Middleware
const logger = require('./middleware/logger');
const validateContentType = require('./middleware/validateContentType');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const PORT = process.env.PORT || 3000;

// 1. Global Logging Middleware
app.use(logger);

// 2. JSON Middleware
app.use(express.json());

// 3. Content-Type Validation Middleware (for POST and PUT)
app.use(validateContentType);

// Routes
app.use('/tasks', taskRoutes);

// 6. Custom 404 Handler (for undefined routes)
app.use(notFound);

// 5. Global Error Handling Middleware (must be after routes)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
