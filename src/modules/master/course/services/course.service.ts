// src/services/course.service.ts
import { PrismaClient } from "@prisma/client";
import {Status} from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Get all courses (only active ones by default).
 */
export const getAllCoursesService = async () => {
  return prisma.course.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });
};

/**
 * Get course by ID.
 */
export const getCourseByIdService = async (id: string) => {
  return prisma.course.findUnique({
    where: { id },
  });
};

/**
 * Create a new course.
 */
export const createCourseService = async (data: {
  courseName: string;
  courseDescription: string;
  courseDuration: string;
  coursePrice: string | number; // Prisma Decimal accepts string or number
  coverImage?: string;
  createdById?: string;
}) => {
  return prisma.course.create({
    data,
  });
};

/**
 * Update course by ID.
 */
export const updateCourseService = async (
  id: string,
  data: Partial<{
    courseName: string;
    courseDescription: string;
    courseDuration: string;
    coursePrice: string | number;
    coverImage?: string;
    updatedById?: string;
    isActive?: boolean;
  }>
) => {
  return prisma.course.update({
    where: { id },
    data,
  });
};

/**
 * Soft delete course (set isActive = false).
 */
export const deleteCourseService = async (id: string) => {
  return prisma.course.update({
    where: { id },
    data: { isActive: false },
  });
};
