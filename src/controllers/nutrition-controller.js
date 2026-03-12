import {
  listAllNutritionByUserId,
  findNutritionById,
  addNutrition,
  updateNutritionById,
  removeNutritionById,
} from '../models/nutrition-model.js';

const getNutrition = async (req, res) => {
  try {
    const result = await listAllNutritionByUserId(req.user.user_id);

    if (result?.error) {
      return res.status(500).json(result);
    }

    res.json(result);
  } catch {
    res.status(500).json({message: 'Internal server error'});
  }
};

const getNutritionById = async (req, res) => {
  try {
    const result = await findNutritionById(req.params.id, req.user.user_id);

    if (result?.error) {
      return res.status(500).json(result);
    }

    if (!result) {
      return res.status(404).json({message: 'Nutrition entry not found'});
    }

    res.json(result);
  } catch {
    res.status(500).json({message: 'Internal server error'});
  }
};

const postNutrition = async (req, res) => {
  try {
    const {meal_type, calories, notes} = req.body;
    const user_id = req.user.user_id;

    if (!meal_type || !user_id) {
      return res.status(400).json({message: 'meal_type is required'});
    }

    const result = await addNutrition({
      user_id,
      meal_type,
      calories,
      notes,
    });

    if (result?.error) {
      return res.status(500).json(result);
    }

    res.status(201).json({
      message: 'New nutrition entry added',
      ...result,
    });
  } catch {
    res.status(500).json({message: 'Internal server error'});
  }
};

const putNutrition = async (req, res) => {
  try {
    const {meal_type, calories, notes} = req.body;

    if (!meal_type) {
      return res.status(400).json({message: 'meal_type is required'});
    }

    const result = await updateNutritionById(
      req.params.id,
      req.user.user_id,
      {meal_type, calories, notes}
    );

    if (result?.error) {
      return res.status(500).json(result);
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({message: 'Nutrition entry not found'});
    }

    res.json({message: 'Nutrition entry updated'});
  } catch {
    res.status(500).json({message: 'Internal server error'});
  }
};

const deleteNutrition = async (req, res) => {
  try {
    const result = await removeNutritionById(req.params.id, req.user.user_id);
    if (result?.error) {
      return res.status(500).json(result);
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({message: 'Nutrition entry not found'});
    }
    res.json({message: 'Nutrition entry deleted'});
  } catch {
    res.status(500).json({message: 'Internal server error'});
  }
};

export {
  getNutrition,
  getNutritionById,
  postNutrition,
  putNutrition,
  deleteNutrition,
};
