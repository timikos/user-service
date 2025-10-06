const redis = require('redis');

const client = redis.createClient({
    url: 'redis://redis-db:6379' 
});

module.exports = client;
