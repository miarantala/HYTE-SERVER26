import express from 'express';
import {
  getSleepEntries,
  getSleepById,
  postSleep,
  putSleep,
  deleteSleep,
} from '../controllers/sleep-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';

const sleepRouter = express.Router();

sleepRouter
  .route('/')
  .get(authenticateToken, getSleepEntries)
  .post(authenticateToken, postSleep);

sleepRouter
  .route('/:id')
  .get(authenticateToken, getSleepById)
  .put(authenticateToken, putSleep)
  .delete(authenticateToken, deleteSleep);

export default sleepRouter;
