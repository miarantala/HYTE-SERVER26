import express from 'express';
import {getMe, getUsers, postLogin, postUser, getUserById, putUserById, deleteUserById} from '../controllers/user-controller.js';
import { authenticateToken } from '../middlewares/authentication.js';

const userRouter = express.Router();

// Users resource endpoints
userRouter.route('/')
// GET all users
.get(getUsers)
// POST new user
.post(postUser);

// POST user login
userRouter.post('/login', postLogin);

// Get user info based on token
userRouter.get('/me', authenticateToken, getMe);

// GET, PUT, DELETE user by ID
userRouter.get('/:id', authenticateToken, getUserById);
userRouter.put('/:id', authenticateToken, putUserById);
userRouter.delete('/:id', authenticateToken, deleteUserById);

export default userRouter;
