import { Router } from 'express';
import Invoice from '../models/Invoice.js';
const router = Router();
router.get('/', async (req,res,next) => { try { res.json(await Invoice.find({user:req.user.id}).populate('client','name').populate('project','title').sort({createdAt:-1})); } catch(e){next(e);} });
router.post('/', async (req,res,next) => { try { const {invoiceNumber,amount}=req.body; if(!invoiceNumber || amount===undefined || Number(amount)<0) return res.status(400).json({message:'Invoice number and valid amount are required'}); res.status(201).json(await Invoice.create({...req.body,amount:Number(amount),user:req.user.id})); } catch(e){next(e);} });
router.patch('/:id/status', async (req,res,next) => { try { const status=req.body.status; if(!['Pending','Paid','Overdue'].includes(status)) return res.status(400).json({message:'Invalid status'}); const item=await Invoice.findOneAndUpdate({_id:req.params.id,user:req.user.id},{status,paidAt:status==='Paid'?new Date():null},{new:true}); if(!item)return res.status(404).json({message:'Invoice not found'}); res.json(item); } catch(e){next(e);} });
router.delete('/:id', async (req,res,next) => { try { const item=await Invoice.findOneAndDelete({_id:req.params.id,user:req.user.id}); if(!item)return res.status(404).json({message:'Invoice not found'}); res.json({message:'Invoice deleted'}); } catch(e){next(e);} });
export default router;
