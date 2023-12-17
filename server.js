import "dotenv/config.js";
import express from 'express';

import  jwt  from './helpers/jwt.js';
import { router as frigoRouter } from './frigo/frigo.router.js';
import { router as uplinkRouter } from './uplink/uplink.router.js';
import { errorHandler } from './helpers/error-handler.js';

import userController from './user/user.controller.js';

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(jwt());

app.use('/user', userController);
app.use('/frigo', frigoRouter);
app.use('/uplink', uplinkRouter);

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Madame Frigo Express Server running on http://localhost:${port}`);
});