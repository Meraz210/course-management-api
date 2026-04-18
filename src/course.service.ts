import { Injectable } from '@nestjs/common';

@Injectable()
export class CourseService {
  getAllCourses() {
    return {
      message: 'All courses fetched successfully',
      data: [],
    };
  }

  getCourseById(id: string) {
    return {
      message: 'Course fetched successfully',
      id,
    };
  }

  createCourse(dto: any) {
    return {
      message: 'Course created successfully',
      data: dto,
    };
  }

  updateCourse(id: string, dto: any) {
    return {
      message: 'Course updated successfully',
      id,
      data: dto,
    };
  }

  partialUpdate(id: string, body: any) {
    return {
      message: `Course ${id} partially updated`,
      data: body,
    };
  }

  patchCourse(id: string, dto: any) {
    return {
      message: 'Course patched successfully',
      id,
      updatedFields: Object.keys(dto),
    };
  }

  deleteCourse(id: string) {
    return {
      message: 'Course deleted successfully',
      id,
    };
  }

  uploadCourseMaterial(id: string, file: Express.Multer.File) {
    return {
      message: 'Material uploaded successfully',
      courseId: id,
      filename: file.originalname,
    };
  }
}
