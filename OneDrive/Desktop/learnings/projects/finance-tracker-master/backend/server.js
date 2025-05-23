require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path =require("path");
const app =express();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const incomeRoutes = require("./routes/incomeRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes")
//Middleware to handle CORS

app.use(
    cors({
        origin: ["http://localhost:5173/" || "*"],
        methods:["GET","POST","PUT","DELETE"],
        credentials: true, // <-- Important for cookies and authorization headers
        allowedHeaders:["Content-Type","Authorization"],
    })
);

app.use(express.json());
app.use(express.urlencoded({extended:true}));

connectDB();

app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/income",incomeRoutes);
app.use("/api/v1/expense",expenseRoutes);
app.use("/api/v1/dashboard",dashboardRoutes)


//Serve uploads folder
app.use("/uploads",express.static(path.join(__dirname,"uploads")));

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=> console.log(`Server running on port ${PORT}`));

