import { Router } from 'express';
import Client from '../models/Client.js';
const router = Router();
router.get('/', async (req, res, next) => { try { res.json(await Client.find({ user: req.user.id }).sort({ createdAt: -1 })); } catch(e) { next(e); } });
router.post('/', async (req, res, next) => { try { if (!req.body.name) return res.status(400).json({message:'Client name is required'}); res.status(201).json(await Client.create({ ...req.body, user: req.user.id })); } catch(e) { next(e); } });
router.put('/:id', async (req, res, next) => { try { const item = await Client.findOneAndUpdate({ _id:req.params.id, user:req.user.id }, req.body, {new:true, runValidators:true}); if(!item) return res.status(404).json({message:'Client not found'}); res.json(item); } catch(e) { next(e); } });
router.delete('/:id', async (req, res, next) => { try { const item = await Client.findOneAndDelete({ _id:req.params.id, user:req.user.id }); if(!item) return res.status(404).json({message:'Client not found'}); res.json({message:'Client deleted'}); } catch(e) { next(e); } });
export default router;
