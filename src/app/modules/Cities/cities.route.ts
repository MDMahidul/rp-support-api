import express from 'express';
import { CitiesController } from './cities.controller';

export const router = express.Router();

router.get('/all-cities', CitiesController.getCities);

export const CitiesRouter = router;
