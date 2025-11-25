import express from 'express'
import { registration ,login,refresh,logout} from "../controller/registration.controller.js";
import {asyncWrapper} from '../middleware/asyncWrapper.midleware.js'
const router =express.Router()
router.post('/register',asyncWrapper(registration))
router.post('/login',asyncWrapper(login))
router.post('/refresh',asyncWrapper(refresh))
router.post('/logout',asyncWrapper(logout))
export default router