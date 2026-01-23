/**
 * Mock data for user endpoints
 */

const users = [
  {
    id: 1,
    username: "johndoe",
    password: "password1",
    email: "johndoe@example.com"
  },
  {
    id: 2,
    username: "janedoe",
    password: "password2",
    email: "janedoe@example.com"
  },
  {
    id: 3,
    username: "bobsmith",
    password: "password3",
    email: "bobsmith@example.com"
  }
];

const getUsers = (req, res ) => {
  for ( let i=0; i<users.length; i++) {
    delete users[i].password;
    //users[i].email = 'sensored';
  }
  res.json(users);
};

const getUserById = (req, res) => {
  console.log('Get a new user id:', req.params.id);
  const userFound = users.find(user => user.id == req.params.id);
  if (userFound) {
    const userToReturn = {...userFound};
    delete userToReturn.password;
    res.json(userToReturn);
  } else {
    res.status(404).json({message: 'User not found'});
  }
};

const putUserById = (req, res) => {
console.log('Update user id:', req.params.id);
const userFound = users.find(user => user.id == req.params.id);
if (!userFound) {
  return res.status(404).json({message: 'User not found'});
} else {
  userFound.username = req.body.username;
  res.json({message: 'User updated successfully'});
}
};

const deleteUserById = (req, res) => {
  const id = Number(req.params.id);
  console.log('Delete user id:', id);
  const userIndex = users.findIndex(user => user.id === id);
  if (userIndex == -1) {
    res.status(404).json({message: 'User not found'});
  } else {
    users.splice(userIndex, 1);
    res.json({message: 'User deleted succesfully'});
  }
};

// Registeration
const postNewUser = (req, res) => {
  const newUser = req.body;
  if (!(newUser.username && newUser.password && newUser.email)) {
    return res.status(400).json({error: 'required fields missing'});
  }
  // NEVER log user info after the first tests!
  //console.log('registering new user', newUser);
  const newId = users[users.length-1].id + 1;
  users.push({id: newId, ...newUser});
  delete newUser.password;
  console.log('users', users);
  res.status(201).json({message: 'new user added', user_id: newId});
};


const postLogin = (req, res) => {
  const {username, password} = req.body;
  const userFound = users.find(user => username === user.username);
  if (userFound) {
    if (userFound.password === password) {
      delete userFound.password;
      return res.json({message: ' login ok', user: userFound});
    }
    return res.status(403).json({error: 'invalid password'});
  }
  res.status(404).json({error: 'user not found'});
};


export {getUsers, postNewUser, postLogin, getUserById, putUserById, deleteUserById};
