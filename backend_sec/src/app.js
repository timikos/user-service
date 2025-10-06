const express = require('express');
const http = require("http");
const WebSocket = require("ws");
const { Kafka } = require('kafkajs');
const cors = require('cors')
const routes = require('./routes');
const { body, validationResult } = require('express-validator');
const logger = require('./logger');


const app = express();
let wsHelper;
const server = http.createServer(app);
const webSocketServer = new WebSocket.Server({ server });



const corsOptions = {
      origin: '*', // Replace with your frontend origin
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

 app.get('/', (req, res) => {
        res.send('Hello from Express!');
    });

const kafka = new Kafka({
    clientId: 'my-express-consumer',
    brokers: ['localhost:29092']
});
const consumer = kafka.consumer({ groupId: 'my-consumer-group' });

webSocketServer.on('connection', ws => {
   wsHelper = ws
      ws.on('message', message => {
          console.log(`Received: ${message}`);
          ws.send(`Server received: ${message}`);
      });

      ws.on('close', () => {
          console.log('Client disconnected');
      });

      ws.on('error', error => {
          console.error('WebSocket error:', error);
      });
});


const runConsumer = async () => {
    await consumer.connect();
    await consumer.subscribe({ topic: 'my-topic', fromBeginning: true });
    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
          console.log({
              value: message.value.toString(),
          });
          if (message.value.toString() === '{"ws":true}') {
            wsHelper.send('ws')
          }
        },
    }
  );
};

runConsumer().catch(console.error);

app.use('/api', routes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
server.listen(8999, () => console.log("WS started"))