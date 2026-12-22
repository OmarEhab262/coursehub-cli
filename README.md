# CourseHub CLI

A simple command-line tool for managing courses and tracking progress using Node.js.

## Features

- Add, update, and delete courses.
- List all saved courses.
- Search for courses.
- View course statistics.
- Interactive prompts.
- JSON-based data storage.

## Installation and Usage

### Global Installation

Install CourseHub CLI globally to use it from any directory on your system.

```bash
npm install -g @omarehab262/coursehub-cli
```

Run the CLI directly:

```bash
coursehub --help
coursehub add
coursehub list
coursehub search
coursehub update
coursehub delete
coursehub stats
```

### Local Installation

Install CourseHub CLI inside a specific project without installing it globally.

Navigate to your project directory:

```bash
cd your-project
```

Install the package:

```bash
npm install @omarehab262/coursehub-cli
```

Run the CLI using `npx`:

```bash
npx coursehub --help
npx coursehub add
npx coursehub list
npx coursehub search
npx coursehub update
npx coursehub delete
npx coursehub stats
```

## Available Commands

| Command            | Description                |
| ------------------ | -------------------------- |
| `coursehub --help` | Display available commands |
| `coursehub add`    | Add a new course           |
| `coursehub list`   | List all courses           |
| `coursehub search` | Search for courses         |
| `coursehub update` | Update a course            |
| `coursehub delete` | Delete a course            |
| `coursehub stats`  | View course statistics     |

For local installations, prefix each command with `npx`.

## Run from Source

To run the project directly from the GitHub repository:

```bash
git clone https://github.com/OmarEhab262/coursehub-cli.git
cd coursehub-cli
npm install
```

### Development Commands

```bash
npm start -- --help
npm start -- add
npm start -- list
npm start -- search
npm start -- update
npm start -- delete
npm start -- stats
```

## Uninstallation

### Global

```bash
npm uninstall -g @omarehab262/coursehub-cli
```

### Local

Run this command inside your project directory:

```bash
npm uninstall @omarehab262/coursehub-cli
```
