/**
  You need to create an express HTTP server in Node.js which will handle the logic of a file server.
  - Use built in Node.js `fs` module
  The expected API endpoints are defined below,
  1. GET /files - Returns a list of files present in `./files/` directory
    Response: 200 OK with an array of file names in JSON format.
    Example: GET http://localhost:3000/files
  2. GET /file/:filename - Returns content of given file by name
     Description: Use the filename from the request path parameter to read the file from `./files/` directory
     Response: 200 OK with the file content as the response body if found, or 404 Not Found if not found. Should return `File not found` as text if file is not found
     Example: GET http://localhost:3000/file/example.txt
    - For any other route not defined in the server return 404
    Testing the server - run `npm run test-fileServer` command in terminal
 */
const express = require('node:express');
const fs = require('node:fs');
const fsP = require('node:fs/promises');
const path = require('node:path');
const app = express();
const port = 3000;

// Helping Function
function readFromFile(filePath) {
  return fsP
    .readFile(filePath, 'utf-8')
    .then((data) => {
      return data;
    })
    .catch((err) => {
      console.log(err);
      throw err;
    });
}

// Routes
app.get('/files', allFiles);
app.get('/files/:folder', allFilesInFolder);
app.get('/file', readFile); 
app.all('*', notFound);

/* 
1. /file?folder=files&fileName=a.txt
2. /file?fileName=a.txt
*/

// Controller Function
function notFound(req, res) {
  res.status(404).send('Route not found');
}

async function allFiles(req, res) {
  try {
    const filePath = path.join(__dirname, '');
    const files = await fsP.readdir(filePath);
    res
      .status(200)
      .json({ error: false, data: files, count: files?.length, message: 'All Files Data' });
  } catch (error) {
    console.log('🚀 ~ file: fileServer.js:35 ~ allFiles ~ error:', error);
    res.status(500).json({ error: true, message: 'There Is Some Error...' });
  }
}

async function allFilesInFolder(req, res) {
  try {
    const folderName = req.params.folder;
    const filePath = path.join(__dirname, folderName);
    const files = await fsP.readdir(filePath);
    res
      .status(200)
      .json({ error: false, data: files, count: files?.length, message: 'All Files Data' });
  } catch (error) {
    console.log('🚀 ~ file: fileServer.js:48 ~ allFilesInFolder ~ error:', error);
    res.status(500).json({ error: true, message: 'There Is Some Error...' });
  }
}

async function readFile(req, res) {
  try {
    const { folder, fileName } = req.query;
    if (!folder && !fileName) {
      res.status(400).json({ error: true, message: 'No File Mentioned...' });
    }
    const filePath = folder
      ? path.join(__dirname, folder, fileName)
      : path.join(__dirname, fileName);
    let content = await readFromFile(filePath);
    res.status(200).json({ error: false, data: content, message: 'File Read Successfully...' });
  } catch (error) {
    console.log('🚀 ~ file: fileServer.js:65 ~ readFile ~ error:', error);
    res.status(500).json({ error: true, message: 'There Is Some Error...' });
  }
}

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
});

module.exports = app;
