import express from 'express';
import cors from 'cors';
import itemRouter from './routes/item-router.js';
import userRouter from './routes/user-router.js';
import requestLogger from './middlewares/logger.js';
import entryRouter from './routes/entry-router.js';
import nutritionRouter from './routes/nutrition-router.js';
import exerciseRouter from './routes/exercise-router.js';
import sleepRouter from './routes/sleep-router.js';
const hostname = '127.0.0.1';
const app = express();
const port = 3000;

// enable CORS requests
app.use(cors());

// parsitaan json data pyynnöstä ja lisätään request-objektiin
app.use(express.json());
// tarjoillaan webbisivusto (front-end) palvelimen juuressa
app.use('/', express.static('public'));
// Oma loggeri middleware, käytössä koko sovelluksen laajuisesti eli käsittee kaikki http-pyynnöt
app.use(requestLogger);

// API root
app.get('/api', (req, res) => {
  res.send('Teacher example Health Diary API!');
});

// Users resource router for all /api/users routes
app.use('/api/users', userRouter);
// Diary entries resource router
app.use('/api/entries', entryRouter);
// Nutrition resource router
app.use('/api/nutrition', nutritionRouter);
// Exercise items resource router
app.use('/api/exercises', exerciseRouter);
// Item resource router
app.use('/api/items', itemRouter);
// Sleep resource router
app.use('/api/sleep', sleepRouter);


app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
