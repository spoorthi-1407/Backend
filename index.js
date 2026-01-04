import express from 'express';
import cors from'cors'
import mongoConnection from "./Db.js";
import ExpenseRouts from'./routes/ExpenseRouts.js'
const app=express();
app.use(express.json())
app.use(cors())
mongoConnection();
app.get('/test',(req,res)=>{
    res.send("Hi backend")

})
const Port=7001;
app.use('/Expense',ExpenseRouts);
app.listen(Port,()=>{
console.log("backend is run"+Port)
})
