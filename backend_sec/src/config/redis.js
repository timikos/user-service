const redis = require('redis');

const client = redis.createClient({
    host: 'localhost', // или 'localhost'
    port: 6379,
    // password: 'your_password' // если у вас установлен пароль
});

module.exports = client;
