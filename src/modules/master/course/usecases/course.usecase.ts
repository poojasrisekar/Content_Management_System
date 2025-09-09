import prisma from "../../../../shared/prisma";

export const getAllCoursesUsecase = async (filters: any = {}) => {
	return await prisma.course.findMany({
		where: { isActive: filters.isActive ?? true },
	});
};

export const getCourseByIdUsecase = async (id: string) => {
	return await prisma.course.findUnique({ where: { id } });
};

export const createCourseUsecase = async (data: any) => {
	return await prisma.course.create({ data });
};

export const updateCourseUsecase = async (id: string, data: any) => {
	return await prisma.course.update({
		where: { id },
		data,
	});
};

export const DeleteCourseUsecase = async (id: string, updatedById?: string) => {
	return await prisma.course.update({
		where: { id },
		data: { isActive: false, updatedById },
	});
};
