import { Router } from 'express';
import Project from '../models/Project.js';
const router = Router();
router.get('/', async (req,res,next) => { try { res.json(await Project.find({user:req.user.id}).populate('client','name').sort({createdAt:-1})); } catch(e){next(e);} });
router.post('/', async (req,res,next) => { try { if(!req.body.title) return res.status(400).json({message:'Project title is required'}); res.status(201).json(await Project.create({...req.body,user:req.user.id})); } catch(e){next(e);} });
router.put('/:id', async (req,res,next) => { try { const p=await Project.findOneAndUpdate({_id:req.params.id,user:req.user.id},req.body,{new:true,runValidators:true}); if(!p)return res.status(404).json({message:'Project not found'}); res.json(p); } catch(e){next(e);} });
router.delete('/:id', async (req,res,next) => { try { const p=await Project.findOneAndDelete({_id:req.params.id,user:req.user.id}); if(!p)return res.status(404).json({message:'Project not found'}); res.json({message:'Project deleted'}); } catch(e){next(e);} });
export default router;
