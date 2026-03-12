import express from 'express';
import {
  getExercises,
  getExerciseById,
  postExercise,
  putExercise,
  deleteExercise,
} from '../controllers/exercise-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';

const exerciseRouter = express.Router();

exerciseRouter
  .route('/')
  .get(authenticateToken, getExercises)
  .post(authenticateToken, postExercise);

exerciseRouter
  .route('/:id')
  .get(authenticateToken, getExerciseById)
  .put(authenticateToken, putExercise)
  .delete(authenticateToken, deleteExercise);

export default exerciseRouter;
