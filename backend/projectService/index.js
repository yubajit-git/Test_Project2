require('dotenv').config();
const express = require('express');
const cors = require('cors');
const redis = require('redis');

const projectDomainRoutes = require('./routes/projectDomain.route');
const projectRoutes = require('./routes/project.route')
const projectContentRoutes = require('./routes/projectContent.route')

const app = express();

app.use(express.json());

app.use(cors());

app.use('/api/projectdomain', projectDomainRoutes);
app.use('/api/projects', projectRoutes)
app.use('/api/projectcontent', projectContentRoutes)

// Redis connection test block
const redisClient = redis.createClient({
  url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`
});

redisClient.connect()
  .then(() => redisClient.ping())
  .then(pong => {
    console.log('Redis ping response:', pong);  // should log 'PONG'
  })
  .catch(err => {
    console.error('Redis connection error:', err);
  });

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
