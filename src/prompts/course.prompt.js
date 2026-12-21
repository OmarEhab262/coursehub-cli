import inquirer from "inquirer";

export const promptCourse = async () => {
  return await inquirer.prompt([
    {
      type: "input",
      name: "title",
      message: "Enter the course title:",
      validate: (value) =>
        value.trim().length >= 3 || "Title must contain at least 3 characters.",
      filter: (value) => value.trim(),
    },
    {
      type: "number",
      name: "price",
      message: "Enter the course price:",
      validate: (value) =>
        (Number.isFinite(value) && value >= 0) || "Enter a valid price.",
    },
    {
      type: "select",
      name: "category",
      message: "Select a category:",
      choices: [
        "Frontend",
        "Backend",
        "Full Stack",
        "Mobile",
        "Database",
        "Other",
      ],
    },
    {
      type: "select",
      name: "status",
      message: "Select the course status:",
      choices: ["Not Started", "In Progress", "Completed"],
    },
  ]);
};

export const selectCourse = async (courses) => {
  const { id } = await inquirer.prompt([
    {
      type: "select",
      name: "id",
      message: "Select a course:",
      choices: courses.map((course) => ({
        name: `${course.title} | ${course.status}`,
        value: course.id,
      })),
    },
  ]);

  return id;
};

export const confirmDelete = async () => {
  const { confirmed } = await inquirer.prompt([
    {
      type: "confirm",
      name: "confirmed",
      message: "Are you sure you want to delete this course?",
      default: false,
    },
  ]);

  return confirmed;
};
