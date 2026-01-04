import mongoose from "mongoose";
const mongo_URL="mongodb+srv://spoorthipoojary254:spoorthi123@cluster0.jkxsmcv.mongodb.net/"
const mongoConnection=()=>{
    try {
        const connection=mongoose.connect(mongo_URL);
        console.log("yeahhh!!!!! Database connected")
    } catch (error) {
        console.log("Oops error in db")
    }
}
export default mongoConnection