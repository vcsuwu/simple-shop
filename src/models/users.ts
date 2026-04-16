import * as db from './db.js';
import bcrypt from 'bcrypt';

type User = {
  id: number,
  username: string,
  password: string,
  created_at: Date,
}

async function generatePassword(plainPassword: string): Promise<string> {
  const saltRounds = 10;
  return await bcrypt.hash(plainPassword, saltRounds)
};


async function getUsers(): Promise<User[]>  {
  const res = await db.query('SELECT * FROM users');
  return res.rows;
};

async function getUser(username: string): Promise<User> {
  const res = await db.query('SELECT * FROM users WHERE username = $1', [username]);
  return res.rows[0];
};

async function addUser(username: string, password: string) {
  const finPassword = await generatePassword(password);
  const res = await db.query('INSERT INTO users(username,password) VALUES($1, $2)', [username, finPassword]);
  return res;
};

async function deleteUser(username: string) {
  const res = await db.query('DELETE FROM users WHERE username = $1', [username]);
  return res;
};

export {
  getUsers,
  getUser,
  addUser,
  deleteUser
};
