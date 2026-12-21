#!/usr/bin/env node

import { Command } from "commander";
import chalk from "chalk";

import {
  getCourses,
  addCourse,
  searchCourses,
  updateCourse,
  deleteCourse,
} from "./services/course.service.js";

import {
  promptCourse,
  selectCourse,
  confirmDelete,
} from "./prompts/course.prompt.js";

const program = new Command();

program
  .name("courseHub-cli")
  .description("Manage your courses from the terminal")
  .version("1.0.0");

const handleAction =
  (action) =>
  async (...args) => {
    try {
      await action(...args);
    } catch (error) {
      console.error(chalk.red(`Error: ${error.message}`));
      process.exitCode = 1;
    }
  };

const displayCourses = (courses) => {
  if (courses.length === 0) {
    console.log(chalk.yellow("No courses found."));
    return;
  }

  console.table(
    courses.map(({ title, price, category, status }) => ({
      title,
      price,
      category,
      status,
    })),
  );
};

program
  .command("add")
  .alias("a")
  .description("Add a new course")
  .action(
    handleAction(async () => {
      const answers = await promptCourse();

      const course = await addCourse(answers);

      console.log(chalk.green(`✔ "${course.title}" added successfully.`));
    }),
  );

program
  .command("list")
  .alias("l")
  .description("List all courses")
  .action(
    handleAction(async () => {
      const courses = await getCourses();

      displayCourses(courses);
    }),
  );

program
  .command("search <keyword>")
  .description("Search courses by title")
  .action(
    handleAction(async (keyword) => {
      const courses = await searchCourses(keyword);

      displayCourses(courses);
    }),
  );

program
  .command("update")
  .alias("u")
  .description("Update an existing course")
  .action(
    handleAction(async () => {
      const courses = await getCourses();

      if (courses.length === 0) {
        console.log(chalk.yellow("No courses to update."));
        return;
      }

      const id = await selectCourse(courses);
      const answers = await promptCourse();

      await updateCourse(id, answers);

      console.log(chalk.green("✔ Course updated successfully."));
    }),
  );

program
  .command("delete")
  .alias("d")
  .description("Delete an existing course")
  .action(
    handleAction(async () => {
      const courses = await getCourses();

      if (courses.length === 0) {
        console.log(chalk.yellow("No courses to delete."));
        return;
      }

      const id = await selectCourse(courses);
      const confirmed = await confirmDelete();

      if (!confirmed) {
        console.log(chalk.yellow("Deletion cancelled."));
        return;
      }

      await deleteCourse(id);

      console.log(chalk.green("✔ Course deleted successfully."));
    }),
  );

program
  .command("stats")
  .description("Show course statistics")
  .action(
    handleAction(async () => {
      const courses = await getCourses();

      const stats = {
        total: courses.length,
        notStarted: courses.filter((course) => course.status === "Not Started")
          .length,
        inProgress: courses.filter((course) => course.status === "In Progress")
          .length,
        completed: courses.filter((course) => course.status === "Completed")
          .length,
        totalValue: courses.reduce((total, course) => total + course.price, 0),
      };

      console.table(stats);
    }),
  );

await program.parseAsync(process.argv);
