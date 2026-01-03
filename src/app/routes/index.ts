import { Router } from "express";

const router = Router();

const modelsRoutes=[

];

modelsRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;