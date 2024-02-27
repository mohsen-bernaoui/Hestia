const express = require('express');
const userRoutes = require('./Routes/user');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const helmet = require('helmet');
const cors = require('cors')
const {contains} = require("validator");
const connectDB = require('./Config/db');
const dashboardRoute=require('./Routes/dashboard')

const app = express();

connectDB();

app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use('/auth',userRoutes);
app.use('/dashboard',dashboardRoute);



const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
