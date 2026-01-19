import cron from 'node-cron';
import { timeoutUpdate } from '../service/task.service.js';

export const TimeOutUpdateCron = function () {
    cron.schedule('*/1 * * * *', async () => { // run after every 1 mins
        timeoutUpdate()
    });
}

