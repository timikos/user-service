const express = require('express');
const { Kafka } = require('kafkajs');
const app = express();
const cors = require('cors')
const routes = require('./routes');
const { body, validationResult } = require('express-validator');
const logger = require('./logger');
const client = require('./config/redis');
const clientProm = require('prom-client');
const { MongoClient } = require('mongodb');


const registerProm = new clientProm.Registry();

const uri = "mongodb://admin:password@localhost:27017";
const clientMongo = new MongoClient(uri);

registerProm.setDefaultLabels({
  app: 'backend'
})
clientProm.collectDefaultMetrics({ registerProm })

const httpRequestDurationMicroseconds = new clientProm.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.1, 0.3, 0.5, 0.7, 1, 3, 5, 7, 10]
})
registerProm.registerMetric(httpRequestDurationMicroseconds);
const end = httpRequestDurationMicroseconds.startTimer();

const httpRequestCounter = new clientProm.Counter({
    name: 'http_requests_total',
    help: 'Total HTTP requests',
    labelNames: ['method', 'status_code']
});
registerProm.registerMetric(httpRequestCounter);

// Expose metrics
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', registerProm.contentType);
    res.end(await registerProm.metrics());
});

async function run() {
    try {
        await clientMongo.connect();
        const db = clientMongo.db("myDb");

        // Получение списка коллекций
        const collections = await db.listCollections().toArray();
        console.log("Коллекции:", collections.map(col => col.name)); // Вывод только имен коллекций

        const result = await db.command({ ping: 1 });
        console.log("Подключение с сервером успешно установлено");
        console.log(result);

    } finally {
        await clientMongo.close(); // Не забудьте закрыть соединение
    }
}
run().catch(console.dir);

// app.use(cors())

const corsOptions = {
      origin: ['http://localhost:3000', 'http://localhost:8080'],
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    };
app.use(cors(corsOptions));

app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});

app.use((err, req, res, next) => {
  logger.error(err.message);
  res.status(500).send('Something broke!');
});

app.use(express.json());

client.on('error', (err) => {
    console.error('Redis Client ошибка', err);
});

client.connect().then(() => {
    console.log('Redis подключен');
});

const kafka = new Kafka({
    clientId: 'my-express-app',
    brokers: ['localhost:29092'] // Replace with your Kafka broker addresses
});

const producer = kafka.producer();

app.post('/sendMessage', async (req, res) => {
    try {
        await producer.connect();
        await producer.send({
            topic: 'my-topic',
            messages: [{ value: JSON.stringify(req.body) }],
        });
        await producer.disconnect();
        res.status(200).send('Message sent to Kafka');
    } catch (error) {
        console.error('Error sending message to Kafka:', error);
        res.status(500).send('Failed to send message to Kafka');
    }
});

app.get('/users', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    end('/users', 500, 'GET')
    next();
  },
  routes
);

app.get('/list-mongo', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  routes
);

app.post('/list-mongo/add', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  routes
);

app.delete('/list-mongo/deleteAll', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  routes
);

app.post('/user/add', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  routes
);

app.put('/user/update/:id', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  routes
);

app.delete('/user/delete/:id', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  routes
);

app.delete('/users', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  routes
);

app.get('/users-redis', async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
}, routes);

app.post('/users-redis/add', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  routes
);

app.delete('/users-redis/delete', 
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  routes
);

app.use('/api', routes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});