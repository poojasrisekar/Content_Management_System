import express from "express";
import {
	getAllCoursesController,
	getCourseByIdController,
	createCourseController,
	updateCourseController,
	deleteCourseController,
} from "../controllers/course.controller";

import { validateRequest } from "../../../../middleware/validateRequest";
import { getCoursesSchema,
	getCourseByIdSchema,
	cCourseSchema as createCourseSchema,
	updateCourseSchema,
	DeleteCourseSchema,
} from "../validations/course.schema";

const courseRouter = express.Router();

courseRouter.get("/getAllCourses",
	validateRequest(getCoursesSchema, "query"),
	getAllCoursesController);

courseRouter.get("/getCourseById/:id",
	validateRequest(getCourseByIdSchema, "params"),
	getCourseByIdController);

courseRouter.post("/createCourse",
	validateRequest(createCourseSchema, "body"),
	 createCourseController);

courseRouter.put("/updateCourse/:id",
	validateRequest(updateCourseSchema, "body"),
	 updateCourseController);

courseRouter.patch("/deleteCourse/:id",
	validateRequest(DeleteCourseSchema, "params"),
	 deleteCourseController);

export default courseRouter;
