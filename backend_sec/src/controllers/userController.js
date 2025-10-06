const pool = require('../config/db');
const client = require('../config/redis');

exports.getUsers = async (req, res) => {
  try {
    console.log('1')
    const result = await pool.query('SELECT * FROM USERS');
    console.log('2')
    res.status(200).json(result.rows);
    console.log('3')
  } catch (err) {
    console.log('1')
    console.log(err)
    res.status(500).json({ error: err.message });
  }
};

exports.getUsersRedis = async (req, res) => {
  try {
      // Пытаемся получить данные пользователя из кэша Redis
      const cachedUser = await client.keys(`*`);

      if (cachedUser) {
          console.log('Data from cache');
          return res.json(cachedUser);
      } else {
        return res.json([])
      }
  } catch (error) {
      res.status(500).json({ error: error.message });
  }
};


exports.deleteAllUsers = async (req, res) => {
  try {
    const result = await pool.query('TRUNCATE TABLE USERS');
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteAllUsersRedis = async (req, res) => {
  try {
    await client.flushAll();
    res.status(200).json([]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.addUser = async (req, res) => {
  const { username, age } = req.body;
  try {
    const result = await pool.query('INSERT INTO USERS (username, age) VALUES ($1, $2) RETURNING *', [username, age]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addUserRedis = async (req, res) => {
  const { username, age } = req.body;
  try {
    const user = { username: username, age: age };
    await client.set(`${username}:${age}`, JSON.stringify(user));

    res.json(user);
  
  } catch (error) {
      res.status(500).json({ error: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM USERS WHERE id = $1 RETURNING *', [id]);
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { username, age } = req.body;
  try {
    const result = await pool.query('UPDATE USERS SET username = $1, age = $2 WHERE id = $3 RETURNING *', [username, age, id]);
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

