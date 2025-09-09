import Joi from "joi";

export const getCoursesSchema = Joi.object({
	pageSize: Joi.number().integer().min(1).optional(),
	pageNumber: Joi.number().integer().min(1).optional(),
	status: Joi.string().valid("active", "inactive").optional(),
});


// ✅ Schema for creating a course
export const cCourseSchema = Joi.object({
	courseName: Joi.string().max(255).required(),
	courseDescription: Joi.string().max(255).required(),
	courseDuration: Joi.string().max(255).required(),
	coursePrice: Joi.number().precision(2).required(),
	coverImage: Joi.string().uri().optional(),

});

// ✅ Schema for updating a course (PATCH)
export const updateCourseSchema = Joi.object({
	courseName: Joi.string().max(255).optional(),
	courseDescription: Joi.string().max(255).optional(),
	courseDuration: Joi.string().max(255).optional(),
	coursePrice: Joi.number().precision(2).optional(),
	coverImage: Joi.string().uri().optional(),
	status: Joi.string().valid("active", "inactive").optional(),
}).min(1); // Require at least one field to update

// ✅ Schema for getting a course by ID
export const getCourseByIdSchema = Joi.object({
	id: Joi.string().uuid().required(),
});

// ✅ Schema for soft delete (just needs id + updatedById)
export const DeleteCourseSchema = Joi.object({
	id: Joi.string().uuid().required(),
});
