import promisePool from '../utils/database.js';


// TODO: lisää modelit ja muokkaa kontrollerit reiteille:
// GET /api/users/:id - get user by id

// GET /api/users - list all users
const listAllUsers = async () => {
  const sql = 'SELECT username, created_at FROM Users';
  const [rows] = await promisePool.query(sql);
  return rows;
};

// POST /api/users - add a new user
const addUser = async (user) => {
  const {username, password, email} = user;
  const sql = `INSERT INTO Users (username, password, email)
               VALUES (?, ?, ?)`;
  const params = [username, password, email];
  try {
    const result = await promisePool.execute(sql, params);
    //console.log('insert result', result);
    return {user_id: result[0].insertId};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

const modifyUserById = async (id, userData) => {
  try {
    const fields = [];
    const values = [];
    if (userData.username !== undefined) {
      fields.push('username = ?');
      values.push(userData.username);
    }
    if (userData.email !== undefined) {
      fields.push('email = ?');
      values.push(userData.email);
    }
    if (userData.password !== undefined) {
      fields.push('password = ?');
      values.push(userData.password);
    }
    if (fields.length === 0) {
      return {affectedRows: 0};
    }
    const sql = `
      UPDATE Users
      SET ${fields.join(', ')}
      WHERE user_id = ?
    `;
    values.push(id);
    const [result] = await promisePool.execute(sql, values);
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Huom: virheenkäsittely puuttuu
const findUserByUsername = async (username) => {
  const sql = 'SELECT * FROM Users WHERE username = ?';
  const [rows] = await promisePool.execute(sql, [username]);
  return rows[0];
};

const findUserById = async (userId) => {
  const sql = 'SELECT * FROM Users WHERE user_id = ?';
  const [rows] = await promisePool.execute(sql, [userId]);
  return rows[0];
};

const removeUserById = async (id) => {
  try {
    const sql = 'DELETE FROM Users WHERE user_id = ?';
    const [result] = await promisePool.execute(sql, [id]);
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

export {findUserByUsername, addUser, listAllUsers, findUserById, modifyUserById, removeUserById};
