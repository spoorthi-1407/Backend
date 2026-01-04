
// import { Schema } from "mongoose";
import Expense from "../models/Expense.js";
export const createExpense=async(req,res)=>{
    try {
        const{title,amount,category}=req.body;
        const newExpense=await Expense.create({
            title:title,
            amount:amount,
            category:category
        })
        res.json({
            message:"Hurry!!!Your data inserted succsefully",
            success:true
        })
    } catch (error) {
        console.log(error)
         res.json({
            message:"OOPS!!!SOME ERROR occurred ",
            success:false
        })
        
    }
}
export const displayData=async(req,res)=>{
    try {
        const ExpenseData=await Expense.find()
        res.json({
            message:"hurrayy!!!! I GOT DATA.....",
            success:true,
            data:ExpenseData
        })
    } catch (error) {
        console.log(error)
        res.json({
            message:"oops there is error",
            success:false
        })
    }
}
        export const singleView=async(req,res)=>{
            try {
                const id=req.params.id;
                const user=await Expense.findById(id);
                res.json({
                    success:true,
                    message:"Yeahhhh I got data",
                    data:user

                })
            } catch (error) {
                console.log(error)
                res.json({
                 success:false,
                message:"Nope there is some error"
                })
                
            }
        }
        export const deleteData=async(req,res)=>{
            try{
                const id=req.params.id;
                const deleteData=await Expense.findByIdAndDelete(id);
                res.json({
                    success:true,
                    message:"successful",
                })
            }catch (error){
                console.log(error)
                res.json({
                 success:false,
                message:"Nope there is some error"

                })
            }
        }
        export const updateData=async(req,res)=>{
            try {
                const id=req.params.id;
                 const{title,amount,category}=req.body;
                 const newData=await Expense.findByIdAndUpdate(id,req.body,{new:true});
                 res.json({
                    success:true,
                    message:"data updated",
                    data:newData
                 })

            } catch (error) {
                console.log(error)
                res.json({
                    success:false,
                    message:error
                })
            }
        }
        
    

