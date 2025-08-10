// db.js
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27018/caradvertising');
        console.log('MongoDB csatlakozás sikeres');
    } catch (err) {
        console.error('MongoDB hiba:', err.message);
        process.exit(1);
    }
};

export default connectDB;
