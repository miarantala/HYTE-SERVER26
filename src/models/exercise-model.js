import promisePool from '../utils/database.js';

const listAllExercisesByUserId = async (userId) => {
  try {
    const sql = `
      SELECT exercise_id, user_id, type, duration, intensity, date
      FROM Exercises
      WHERE user_id = ?
      ORDER BY date DESC
    `;
    const [rows] = await promisePool.execute(sql, [userId]);
    return rows;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const findExerciseById = async (exerciseId, userId) => {
  try {
    const sql = `
      SELECT exercise_id, user_id, type, duration, intensity, date
      FROM Exercises
      WHERE exercise_id = ? AND user_id = ?
    `;
    const [rows] = await promisePool.execute(sql, [exerciseId, userId]);
    return rows[0] || null;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const addExercise = async (exercise) => {
  const {user_id, type, duration, intensity, date} = exercise;

  try {
    const sql = `
      INSERT INTO Exercises (user_id, type, duration, intensity, date)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await promisePool.execute(sql, [
      user_id,
      type,
      duration,
      intensity,
      date,
    ]);

    return {exercise_id: result.insertId};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const updateExerciseById = async (exerciseId, userId, exercise) => {
  const {type, duration, intensity, date} = exercise;

  try {
    const sql = `
      UPDATE Exercises
      SET type = ?, duration = ?, intensity = ?, date = ?
      WHERE exercise_id = ? AND user_id = ?
    `;
    const [result] = await promisePool.execute(sql, [
      type,
      duration,
      intensity,
      date,
      exerciseId,
      userId,
    ]);

    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const removeExerciseById = async (exerciseId, userId) => {
  try {
    const sql = `
      DELETE FROM Exercises
      WHERE exercise_id = ? AND user_id = ?
    `;
    const [result] = await promisePool.execute(sql, [exerciseId, userId]);
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

export {
  listAllExercisesByUserId,
  findExerciseById,
  addExercise,
  updateExerciseById,
  removeExerciseById,
};
