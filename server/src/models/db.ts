import pg from 'pg';
const { Pool } = pg;

const db = new Pool();

const query = async (text:string, params?: (string|number)[]) => {
  const res = await db.query(text, params)
  return res
}

export {
  query
};

