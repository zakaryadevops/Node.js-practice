# Notes CLI Application

A command-line Notes Management Application built with Node.js as part of my Node.js learning journey.

## Features

- Add new notes with a title and content.
- Display all saved notes.
- Delete notes using their unique IDs.
- Store notes persistently in a JSON file.

## Technologies

- Node.js
- JavaScript
- File System (`fs`) module
- Path (`path`) module
- JSON

## Usage

Run commands from the project directory.

**Add a note:**
```bash
node app.js add "Learning Node.js" "Understanding filesystem operations"
```

**List all notes:**
```bash
node app.js list
```

**Delete a note:**
```bash
node app.js delete NOTE_ID
```

## Concepts Practiced

- Node.js core modules
- Asynchronous filesystem operations
- Callbacks
- JSON parsing and serialization
- Command-line arguments (`process.argv`)
- Array methods (`push`, `findIndex`, `splice`)
- Error handling
- npm and project dependencies

## Learning Objective

The objective of this project is to understand how Node.js works outside the browser and gain practical experience building command-line applications using its built-in modules.

---

*Built as part of my Node.js learning journey.*
