import dns from 'dns';
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Database connected")
    } catch (error) {
        if (error?.message?.includes("querySrv")) {
            try {
                dns.setServers(["8.8.8.8", "1.1.1.1"]);
                await mongoose.connect(process.env.MONGODB_URL);
                console.log("Database connected");
                return;
            } catch (retryError) {
                console.log(`Database Error: ${retryError}`);
                return;
            }
        }
        console.log(`Database Error: ${error}`)
    }
}

export default connectDB;