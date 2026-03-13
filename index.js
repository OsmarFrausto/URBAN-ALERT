require('dotenv').config();
// Tools
const express = require('express');
// const { createClient } = require('@supabase/supabase-js');
const connectDB = require('./src/config/database');
const reportesRoutes = require('./src/routes/reportes');
const emailRoute = require('./src/routes/emailRoutes')

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

connectDB();

// DB Connection

//Main route
app.use("/api/reportes", reportesRoutes)
app.use("/api/email", emailRoute)


app.listen(PORT, () => {
    console.log(`Port connection running in: http://localhost:${PORT}`)
});