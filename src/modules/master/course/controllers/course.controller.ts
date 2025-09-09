import { Request, Response, NextFunction } from "express";
import {
	getAllCoursesUsecase,
	getCourseByIdUsecase,
	createCourseUsecase,
	updateCourseUsecase,
	DeleteCourseUsecase,
} from "../usecases/course.usecase";

export const getAllCoursesController = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const courses = await getAllCoursesUsecase();
		return res.status(200).json({ success: true, data: courses });
	} catch (err) {
		next(err);
	}
};

export const getCourseByIdController = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { id } = req.params;
		const course = await getCourseByIdUsecase(id);
		if (!course) return res.status(404).json({ success: false, message: "Course not found" });
		return res.status(200).json({ success: true, data: course });
	} catch (err) {
		next(err);
	}
};

export const createCourseController = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const newCourse = await createCourseUsecase(req.body);
		return res.status(201).json({ success: true, data: newCourse });
	} catch (err) {
		next(err);
	}
};

export const updateCourseController = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { id } = req.params;
		const updatedCourse = await updateCourseUsecase(id, req.body);
		return res.status(200).json({ success: true, data: updatedCourse });
	} catch (err) {
		next(err);
	}
};

export const deleteCourseController = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { id } = req.params;
		await DeleteCourseUsecase(id);
		return res.status(200).json({ success: true, message: "Course deleted successfully" });
	} catch (err) {
		next(err);
	}
};
