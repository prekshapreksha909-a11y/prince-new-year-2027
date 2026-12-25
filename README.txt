HAPPY NEW YEAR PRINCE 2027 — START HERE

WHAT YOU NEED
1. Install Node.js (LTS) from https://nodejs.org/
2. Install Visual Studio Code from https://code.visualstudio.com/
3. Extract this ZIP file before opening the folder in VS Code.

PROJECT CONTENTS
- server.js: Node.js + Express backend
- package.json: project dependencies and start command
- public/index.html: website structure
- public/style.css: design and animations
- public/script.js: gallery, letter and celebration interactions
- public/photos/: put your photos here

STEP-BY-STEP TO RUN
1. Extract Prince_NewYear_2027.zip.
2. Open VS Code.
3. Click File > Open Folder and select Prince_NewYear_2027.
4. Click Terminal > New Terminal.
5. Type: npm install
6. Wait until installation finishes.
7. Type: npm start
8. Open your browser and visit: http://localhost:3000

ADDING YOUR PHOTOS
1. Open public/photos.
2. Copy your photos into this folder.
3. Rename them exactly: photo1.jpg, photo2.jpg, photo3.jpg ... photo15.jpg
4. If your images are PNG, either convert them to JPG or change the matching
   file extension in public/script.js.
5. You can use fewer than 15 photos; missing photos are automatically hidden.

EDITING THE LETTER
Open public/script.js and find the text inside the letterContent variable.
Replace it with your own message for Prince. Keep the quote marks/backticks.

IMPORTANT
- Keep the terminal running while viewing the website.
- To stop the server, click the terminal and press Ctrl + C.
- This is a local website. Other people cannot open localhost on your computer.
- To share it online, deploy the folder to a hosting service that supports Node.js,
  such as Render. Do not publish private photos unless you are comfortable sharing them.
- No database or paid service is needed for local testing.
