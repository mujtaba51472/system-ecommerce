import express from 'express';
import { loginUser, registerUser ,logoutUser, getAllUsers} from '../controllers/userControllers.js';
import isAuthenticated from '../middleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', isAuthenticated, logoutUser);
router.get('/', isAuthenticated, getAllUsers);




export default router;