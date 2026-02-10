const express = require('express');
const app = express();

app.use(express.json())

const apiRoutes = require('./routes/api.routes')

app.use('/api', apiRoutes)

if (process.env.NODE_ENV !== 'test') {
  app.listen(3000, console.log("SERVER ON"));
}

module.exports = app;