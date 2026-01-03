import { Router } from 'express';
import { CitiesRouter } from '../modules/Cities/cities.route';

const router = Router();

const modelsRoutes = [{ path: '/cities', route: CitiesRouter }];

modelsRoutes.forEach(route => {
  router.use(route.path, route.route);
});

export default router;
