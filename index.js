const dotenv = require('dotenv');
const cors = require('cors');
const express = require('express');
const cookieparser = require('cookie-parser')
dotenv.config();
const app = express();
const port = process.env.port || 3000;
const mongoose = require('mongoose');


mongoose.connect(process.env.mongo_uri).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});
app.use(cookieparser());
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
}
));
app.use(express.json());
app.use('/auth/v1', require('./routes/auth'));
app.use('/data/v1', require('./routes/data'));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
