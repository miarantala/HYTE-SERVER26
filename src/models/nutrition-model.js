import promisePool from '../utils/database.js';

const listAllNutritionByUserId = async (userId) => {
  try {
    const sql = `
      SELECT nutrition_id, user_id, meal_type, calories, notes, created_at
      FROM Nutrition
      WHERE user_id = ?
      ORDER BY created_at DESC
    `;
    const [rows] = await promisePool.execute(sql, [userId]);
    return rows;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const findNutritionById = async (nutritionId, userId) => {
  try {
    const sql = `
      SELECT nutrition_id, user_id, meal_type, calories, notes, created_at
      FROM Nutrition
      WHERE nutrition_id = ? AND user_id = ?
    `;
    const [rows] = await promisePool.execute(sql, [nutritionId, userId]);
    return rows[0] || null;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const addNutrition = async (nutrition) => {
  const {user_id, meal_type, calories, notes} = nutrition;

  try {
    const sql = `
      INSERT INTO Nutrition (user_id, meal_type, calories, notes)
      VALUES (?, ?, ?, ?)
    `;
    const [result] = await promisePool.execute(sql, [
      user_id,
      meal_type,
      calories,
      notes,
    ]);

    return {nutrition_id: result.insertId};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const updateNutritionById = async (nutritionId, userId, nutrition) => {
  const {meal_type, calories, notes} = nutrition;

  try {
    const sql = `
      UPDATE Nutrition
      SET meal_type = ?, calories = ?, notes = ?
      WHERE nutrition_id = ? AND user_id = ?
    `;
    const [result] = await promisePool.execute(sql, [
      meal_type,
      calories,
      notes,
      nutritionId,
      userId,
    ]);

    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const removeNutritionById = async (nutritionId, userId) => {
  try {
    const sql = `
      DELETE FROM Nutrition
      WHERE nutrition_id = ? AND user_id = ?
    `;
    const [result] = await promisePool.execute(sql, [nutritionId, userId]);
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

export {
  listAllNutritionByUserId,
  findNutritionById,
  addNutrition,
  updateNutritionById,
  removeNutritionById,
};
