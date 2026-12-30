# MT1 Library Book Management

Part A uses the Node.js HTTP and FS modules (port 3000). Part B uses Express.js (port 4000).

## Step 1: Install the tools (once)
1. Node.js LTS: https://nodejs.org
2. VS Code: https://code.visualstudio.com
3. Git: https://git-scm.com
4. EchoAPI: in VS Code press Ctrl+Shift+X, search "EchoAPI", click Install.
5. Create a free account at https://github.com

Restart VS Code, open a terminal with Ctrl+` and check:

    node -v
    npm -v
    git --version

Each command should print a version number.

## Step 2: Open the project
1. Right-click the ZIP and choose Extract All.
2. In VS Code: File > Open Folder > select the MT1-LIBRARY-LABEXAM folder
   (the one that directly contains package.json).

## Step 3: Install Express

    npm install

On Windows, if PowerShell says "running scripts is disabled", use `npm.cmd install`.

## Step 4: Run Part A (terminal 1)

    node httpServer.js

Open these in the browser:

- http://localhost:3000/
- http://localhost:3000/books
- http://localhost:3000/about
- http://localhost:3000/home
- http://localhost:3000/xyz (shows the 404 response)

To test POST /add-book, in EchoAPI choose New Request, method POST,
URL http://localhost:3000/add-book, Body > raw > JSON, then Send:

    { "id": 4, "title": "Head First Java", "author": "Kathy Sierra", "status": "Available" }

## Step 5: Run Part B (terminal 2)
Click the + icon in the terminal panel, then run:

    node expressApp.js

## Step 6: Test in EchoAPI (port 4000)
Do these in this order. For POST and PUT choose Body > raw > JSON.

| # | Method | URL | Expected |
|---|--------|-----|----------|
| 1 | GET | http://localhost:4000/books | 200, three books |
| 2 | GET | http://localhost:4000/books/1 | 200, one book |
| 3 | POST | http://localhost:4000/books | 201, "Book added successfully" |
| 4 | PUT | http://localhost:4000/books/1 | 200, status "Issued" |
| 5 | DELETE | http://localhost:4000/books/1 | 200, "Book deleted successfully" |
| 6 | GET | http://localhost:4000/books/1 | 404, "Book not found" |

POST body:

    {
      "id": 4,
      "title": "You Don't Know JS",
      "author": "Kyle Simpson",
      "status": "Available",
      "category": "Programming"
    }

PUT body:

    {
      "title": "Eloquent JavaScript",
      "author": "Marijn Haverbeke",
      "status": "Issued",
      "category": "Programming"
    }

Data lives in an array, so restarting a server (Ctrl+C, then run again) resets the books.
Restart after any code change too.

## Step 7: GitHub
On GitHub click New repository, name it MT1-LIBRARY-LABEXAM, and leave
"Add a README" unchecked. Then run these one at a time, replacing the
capitalised parts:

    git config --global user.name "YOUR NAME"
    git config --global user.email "YOUR_EMAIL"

    git init
    git add package.json package-lock.json .gitignore
    git commit -m "Initial project setup with ES modules and Express"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/MT1-LIBRARY-LABEXAM.git
    git push -u origin main

    git add httpServer.js public
    git commit -m "Add Part A: HTTP server, routing and static file serving"
    git push

    git add expressApp.js
    git commit -m "Add Part B: Express REST API with CRUD operations"
    git push

    git add README.md screenshots/.gitkeep
    git commit -m "Add run instructions"
    git push

A sign-in window may open on the first push.

## Step 8: Screenshots
Press Win+Shift+S, then save each image into the screenshots folder.

- 01-http-server-running.png (terminal message)
- 02-home-static-file.png (/home in browser)
- 03-echoapi-get.png
- 04-echoapi-post.png
- 05-echoapi-put.png
- 06-echoapi-delete.png

Also capture the other Part A routes, since each task's output is required.

Then push them:

    git add screenshots
    git commit -m "Add output screenshots"
    git push

Finally open the repository's Commits page and save it as
screenshots/07-github-commits.png, then run:

    git add screenshots
    git commit -m "Add commit history screenshot"
    git push

## Common errors

| Error | Fix |
|-------|-----|
| Cannot find package 'express' | Run npm install |
| Cannot find module ... httpServer.js | Open the correct folder (Step 2) |
| EADDRINUSE | A server is already running. Press Ctrl+C in that terminal |
| Connection refused in EchoAPI | Start the server first |
| remote origin already exists | git remote set-url origin YOUR_REPO_URL |
# FSD-MT1_CSE15_2500320100404-
