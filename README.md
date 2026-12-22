# CourseHub CLI

A simple command-line tool for managing courses and tracking progress using Node.js.

## Features

- Add, update, and delete courses.
- List all saved courses.
- Search for courses.
- View course statistics.
- Interactive prompts.
- JSON-based data storage.

## Installation

```bash
npm install -g coursehub-cli
```

## Usage

```bash
coursehub --help
```

| Command            | Description            |
| ------------------ | ---------------------- |
| `coursehub add`    | Add a new course       |
| `coursehub list`   | List all courses       |
| `coursehub search` | Search for courses     |
| `coursehub update` | Update a course        |
| `coursehub delete` | Delete a course        |
| `coursehub stats`  | View course statistics |

## Run Locally

```bash
git clone https://github.com/OmarEhab262/coursehub-cli.git
cd coursehub-cli
npm install
```

## Usage

```bash
npm start -- --help
npm start -- add
npm start -- list
npm start -- search
npm start -- update
npm start -- delete
npm start -- stats
```
