import {
  listAllExercisesByUserId,
  findExerciseById,
  addExercise,
  updateExerciseById,
  removeExerciseById,
} from '../models/exercise-model.js';

const getExercises = async (req, res) => {
  try {
    const result = await listAllExercisesByUserId(req.user.user_id);

    if (result?.error) {
      return res.status(500).json(result);
    }

    res.json(result);
  } catch (error) {
    console.error('getExercises error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

const getExerciseById = async (req, res) => {
  try {
    const result = await findExerciseById(req.params.id, req.user.user_id);

    if (result?.error) {
      return res.status(500).json(result);
    }

    if (!result) {
      return res.status(404).json({message: 'Exercise not found'});
    }

    res.json(result);
  } catch (error) {
    console.error('getExerciseById error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

const postExercise = async (req, res) => {
  try {
    const {type, duration, intensity, date} = req.body;
    const user_id = req.user.user_id;

    if (!type || !duration) {
      return res.status(400).json({message: 'type and duration are required'});
    }

    const result = await addExercise({
      user_id,
      type,
      duration,
      intensity,
      date,
    });

    if (result?.error) {
      return res.status(500).json(result);
    }

    res.status(201).json({
      message: 'New exercise added',
      ...result,
    });
  } catch (error) {
    console.error('postExercise error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

const putExercise = async (req, res) => {
  try {
    const {type, duration, intensity, date} = req.body;

    if (!type || !duration) {
      return res.status(400).json({message: 'type and duration are required'});
    }

    const result = await updateExerciseById(req.params.id, req.user.user_id, {
      type,
      duration,
      intensity,
      date,
    });

    if (result?.error) {
      return res.status(500).json(result);
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({message: 'Exercise not found'});
    }

    res.json({message: 'Exercise updated'});
  } catch (error) {
    console.error('putExercise error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

const deleteExercise = async (req, res) => {
  try {
    const result = await removeExerciseById(req.params.id, req.user.user_id);

    if (result?.error) {
      return res.status(500).json(result);
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({message: 'Exercise not found'});
    }

    res.json({message: 'Exercise deleted'});
  } catch (error) {
    console.error('deleteExercise error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

export {
  getExercises,
  getExerciseById,
  postExercise,
  putExercise,
  deleteExercise,
};
