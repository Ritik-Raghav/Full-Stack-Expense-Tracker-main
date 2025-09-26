require('dotenv').config();
const express = require('express');
const app = express();

const path = require('path');
const fs = require('fs');

const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');

const bodyParser = require('body-parser');
const connectDB = require('./util/database'); // Changed to mongoose connection

// Import Mongoose models (update these files to use mongoose.Schema)
const User = require('./models/user');
const Expense = require('./models/expense');
const Order = require('./models/order');
const Forgotpassword = require('./models/forgotpassword');
const Files = require('./models/files');

const signupRoutes = require('./routes/signup');
const loginRoutes = require('./routes/login');
const formRoutes = require('./routes/form');
const purchaseRoutes = require('./routes/purchase');
const premiumRoutes = require('./routes/premium');
const forgetRoutes = require('./routes/forget');

const accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' });

app.use(cors());
app.use(helmet());
app.use(compression());
app.use(morgan('combined', { stream: accessLogStream }));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use('/signup/', signupRoutes);
app.use('/login/', loginRoutes);
app.use('/expense/', formRoutes);
app.use('/purchase/', purchaseRoutes);
app.use('/premium/', premiumRoutes);
app.use('/password/', forgetRoutes);

// Mongoose handles relationships differently (via refs in schemas), so no association setup here

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
};

startServer();



