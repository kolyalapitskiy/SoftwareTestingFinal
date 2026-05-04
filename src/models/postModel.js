const pool = require('../db/connection');

exports.findAll = async () => {
  const res = await pool.query('SELECT * FROM posts');
  return res.rows;
};

exports.findById = async (id) => {
  const res = await pool.query('SELECT * FROM posts WHERE id=$1', [id]);
  return res.rows[0];
};

exports.create = async ({ title, content, author }) => {
  const res = await pool.query(
    'INSERT INTO posts (title, content, author) VALUES ($1,$2,$3) RETURNING *',
    [title, content, author]
  );
  return res.rows[0];
};

exports.update = async (id, data) => {
  const res = await pool.query(
    'UPDATE posts SET title=$1, content=$2 WHERE id=$3 RETURNING *',
    [data.title, data.content, id]
  );
  return res.rows[0];
};

exports.remove = async (id) => {
  await pool.query('DELETE FROM posts WHERE id=$1', [id]);
};