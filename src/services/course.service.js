import { readFile, writeFile, mkdir } from "node:fs/promises";
import { randomUUID } from "node:crypto";

const filePath = new URL("../../data/courses.json", import.meta.url);

const readCourses = async () => {
  try {
    const data = await readFile(filePath, "utf-8");
    const courses = JSON.parse(data);

    if (!Array.isArray(courses)) {
      throw new Error("Invalid courses data format.");
    }

    return courses;
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
};

const saveCourses = async (courses) => {
  await mkdir(new URL("../../data/", import.meta.url), {
    recursive: true,
  });

  await writeFile(filePath, JSON.stringify(courses, null, 2), "utf-8");
};

export const getCourses = async () => {
  return await readCourses();
};

export const addCourse = async (courseData) => {
  const courses = await readCourses();

  const newCourse = {
    id: randomUUID(),
    ...courseData,
    createdAt: new Date().toISOString(),
  };

  courses.push(newCourse);

  await saveCourses(courses);

  return newCourse;
};

export const searchCourses = async (keyword) => {
  const courses = await readCourses();

  return courses.filter((course) =>
    course.title.toLowerCase().includes(keyword.toLowerCase()),
  );
};

export const updateCourse = async (id, updatedData) => {
  const courses = await readCourses();

  const index = courses.findIndex((course) => course.id === id);

  if (index === -1) {
    throw new Error("Course not found.");
  }

  courses[index] = {
    ...courses[index],
    ...updatedData,
  };

  await saveCourses(courses);

  return courses[index];
};

export const deleteCourse = async (id) => {
  const courses = await readCourses();

  const filteredCourses = courses.filter((course) => course.id !== id);

  if (filteredCourses.length === courses.length) {
    throw new Error("Course not found.");
  }

  await saveCourses(filteredCourses);
};
