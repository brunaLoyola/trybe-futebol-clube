import { Router } from 'express';
import LbController from '../controllers/leader.controller';

const lbController = new LbController();

const router = Router();

router.get('/', (req, res) => lbController.getLb(req, res));
router.get('/home', (req, res) => lbController.getLb(req, res));
router.get('/away', (req, res) => lbController.getLb(req, res));

export default router;
