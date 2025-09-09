import { Router } from "express";

const routes = Router();

import courseRouter from "../modules/master/course/routes/course.routes";

routes.use(``, courseRouter);


export { routes as apiV1Routes };
