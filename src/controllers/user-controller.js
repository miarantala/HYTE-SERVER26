import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {addUser, findUserByUsername, listAllUsers, findUserById,modifyUserById, removeUserById} from '../models/user-model.js';


const getUsers = async (req, response) => {
  const users = await listAllUsers();
  response.json(users);
};


// Käyttäjän lisäys (rekisteröityminen)
const postUser = async (pyynto, vastaus) => {
  const newUser = pyynto.body;
  // Uusilla käyttäjillä pitää olla kaikki vaaditut ominaisuudet tai palautetaan virhe
  // itse koodattu erittäin yksinkertainen syötteen validointi
  if (!(newUser.username && newUser.password && newUser.email)) {
    return vastaus.status(400).json({error: 'required fields missing'});
  }
  // HUOM: ÄLÄ ikinä loggaa käyttäjätietoja ensimmäisten pakollisten testien jälkeen!!! (tietosuoja)
  //console.log('registering new user', newUser);

  // Lasketaan salasanasta tiiviste (hash)
  const hash = await bcrypt.hash(newUser.password, 10);
  //console.log('salasanatiiviste:', hash);
  // Korvataan selväkielinen salasana tiivisteellä ennen kantaan tallennusta
  newUser.password = hash;
  const newUserId = await addUser(newUser);
  vastaus.status(201).json({message: 'new user added', user_id: newUserId});
};

// Tietokantaversio valmis
const postLogin = async (req, res) => {
  const {username, password} = req.body;
  // haetaan käyttäjä-objekti käyttäjän nimen perusteella
  const user = await findUserByUsername(username);
  //console.log('postLogin user from db', user);
  if (user) {
    // jos asiakkaalta tullut salasana vastaa tietokannasta haettua tiivistettä, ehto on tosi
    if (await bcrypt.compare(password, user.password)) {
      delete user.password;
      // generate & sign token using a secret and expiration time
      // read from .env file
      const token = jwt.sign(user, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
      });
      return res.json({message: 'login ok', user, token});
    }
    return res.status(403).json({error: 'invalid password'});
  }
  res.status(404).json({error: 'user not found'});
};

// getUserById
  const getUserById = async (req, res) => {
  try {
    const requestedUserId = Number(req.params.id);
    const loggedInUserId = req.user.user_id;

    if (requestedUserId !== loggedInUserId) {
      return res.status(403).json({message: 'Forbidden'});
    }
    const user = await findUserById(requestedUserId);
    if (user?.error) {
      return res.status(500).json(user);
    }
    if (!user) {
      return res.status(404).json({message: 'User not found'});
    }
    res.json(user);
  } catch {
    res.status(500).json({message: 'Internal server error'});
  }
};

// putUserById
const putUserById = async (req, res) => {
  try {
    const requestedUserId = Number(req.params.id);
    const loggedInUserId = req.user.user_id;
    if (requestedUserId !== loggedInUserId) {
      return res.status(403).json({message: 'Forbidden'});
    }
    const {username, email, password} = req.body;

    if (!username && !email && !password) {
      return res.status(400).json({message: 'No fields to update'});
    }
    const userData = {};
    if (username !== undefined) userData.username = username;
    if (email !== undefined) userData.email = email;
    if (password !== undefined) {
      userData.password = await bcrypt.hash(password, 10); // Salasanan hashataan addUser-funktiossa, joka hoitaa myös validoinnin
    }
    const result = await modifyUserById(requestedUserId, userData);
    if (result?.error) {
      return res.status(500).json(result);
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({message: 'User not found'});
    }
    res.json({message: 'User updated'});
  } catch {
    res.status(500).json({message: 'Internal server error'});
  }
};
// deleteUserById
const deleteUserById = async (req, res) => {
  try {
    const requestedUserId = Number(req.params.id);
    const loggedInUserId = req.user.user_id;
    if (requestedUserId !== loggedInUserId) {
      return res.status(403).json({message: 'Forbidden'});
    }
    const result = await removeUserById(requestedUserId);
    if (result?.error) {
      return res.status(500).json(result);
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({message: 'User not found'});
    }
    res.json({message: 'User deleted'});
  } catch {
    res.status(500).json({message: 'Internal server error'});
  }
};

// Get user information stored inside token
const getMe = (req, res) => {
  res.json(req.user);
};

export {getUsers, postUser, postLogin, getMe, getUserById, putUserById, deleteUserById};
