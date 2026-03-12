import promisePool from '../utils/database.js';

const listAllSleepByUserId = async (userId) => {
  try {
    const sql = `
      SELECT sleep_id, user_id, sleep_start, sleep_end, quality, notes
      FROM Sleep
      WHERE user_id = ?
      ORDER BY sleep_start DESC
    `;
    const [rows] = await promisePool.execute(sql, [userId]);
    return rows;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const findSleepById = async (sleepId, userId) => {
  try {
    const sql = `
      SELECT sleep_id, user_id, sleep_start, sleep_end, quality, notes
      FROM Sleep
      WHERE sleep_id = ? AND user_id = ?
    `;
    const [rows] = await promisePool.execute(sql, [sleepId, userId]);
    return rows[0] || null;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const addSleep = async (sleep) => {
  const {user_id, sleep_start, sleep_end, quality, notes} = sleep;

  try {
    const sql = `
      INSERT INTO Sleep (user_id, sleep_start, sleep_end, quality, notes)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await promisePool.execute(sql, [
      user_id,
      sleep_start,
      sleep_end,
      quality,
      notes,
    ]);

    return {sleep_id: result.insertId};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const updateSleepById = async (sleepId, userId, sleep) => {
  const {sleep_start, sleep_end, quality, notes} = sleep;

  try {
    const sql = `
      UPDATE Sleep
      SET sleep_start = ?, sleep_end = ?, quality = ?, notes = ?
      WHERE sleep_id = ? AND user_id = ?
    `;
    const [result] = await promisePool.execute(sql, [
      sleep_start,
      sleep_end,
      quality,
      notes,
      sleepId,
      userId,
    ]);

    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const removeSleepById = async (sleepId, userId) => {
  try {
    const sql = `
      DELETE FROM Sleep
      WHERE sleep_id = ? AND user_id = ?
    `;
    const [result] = await promisePool.execute(sql, [sleepId, userId]);
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

export {
  listAllSleepByUserId,
  findSleepById,
  addSleep,
  updateSleepById,
  removeSleepById,
};
