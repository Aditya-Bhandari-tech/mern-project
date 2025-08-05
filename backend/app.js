import express from 'express';
import cors from 'cors'; 
import dotenv from 'dotenv';
import {dbConnection} from './database/dbConnection.js';
import { handleError } from './error/error.js';
import reservationRoutes from './routes/reservationRoute.js';


const app = express();
dotenv.config({ path: './config/config.env' });


app.use(cors(
    {   origin:[process.env],
        credentials: true,
        methods :["POST"]
}));



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/reservation' , reservationRoutes);

dbConnection();

app.use(handleError);

export { app };