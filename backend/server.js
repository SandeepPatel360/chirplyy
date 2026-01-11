import express from 'express';
import authRouter from './routes/auth.routes.js';
const app = express();
import dotenv from 'dotenv';
dotenv.config();    
import mongoose, { connect } from  'mongoose';
import connectMongoDB from './db/connectMongoDB.js';


app.get('/', (req, res) => {
    res.send('API is running....');
    console.log('API is working');
});

app.use('/api/auth', authRouter);

console.log('MONGO_URI:', process.env.MONGO_URI);
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectMongoDB();
}); 
