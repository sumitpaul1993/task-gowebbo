import express from 'express';
import cors from 'cors';
import { DBConnection } from './config/db.config.js';
import { EnvConfig } from './config/env.config.js';
import TaskRouter from './route/task.route.js';
import { TimeOutUpdateCron } from './cron/timeout.cron.js';
const app = new express();
EnvConfig()

// db connection 
DBConnection()

//cron 
TimeOutUpdateCron()

// express config
app.use(cors())
app.use(express.json())

// sample get route
app.get('/', (req, res) => {
    res.status(200).send("Welcome to Gowebbo task.")
});

//define routers
app.use('/task', TaskRouter)

app.listen(process.env.PORT, () => {
    console.log(`Server listen on port ${process.env.PORT}`)
});