import express from "express";
import { createExpense, deleteData, displayData ,singleView, updateData} from "../controller/ExpenseController.js";
const router=express.Router();
router.post('/add',createExpense);
router.get('/view',displayData);
router.get('/singleView/:id',singleView);
router.delete('/delete/:id',deleteData);
router.put('/update/:id',updateData);
export default router;