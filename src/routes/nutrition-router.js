import express from 'express';
import {
  getNutrition,
  getNutritionById,
  postNutrition,
  putNutrition,
  deleteNutrition,
} from '../controllers/nutrition-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';

const nutritionRouter = express.Router();

nutritionRouter
  .route('/')
  .get(authenticateToken, getNutrition)
  .post(authenticateToken, postNutrition);

nutritionRouter
  .route('/:id')
  .get(authenticateToken, getNutritionById)
  .put(authenticateToken, putNutrition)
  .delete(authenticateToken, deleteNutrition);

export default nutritionRouter;
