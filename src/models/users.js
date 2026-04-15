import { db } from './db.js';
import bcrypt from 'bcrypt';

async function generatePassword(plainPassword) {
  const saltRounds = 10;
  return await bcrypt.hash(plainPassword, saltRounds)
};


async function getUsers() {
  const res = await db.query('SELECT * FROM users');
  return res.rows;
}

async function addUser(username, password) {
  const finPassword = await generatePassword(password);
  const res = await db.query('INSERT INTO users(username,password) VALUES($1, $2)', [username, finPassword]);
  return res;
};

async function deleteUser(username) {

}

export {
  getUsers,
  addUser
};
