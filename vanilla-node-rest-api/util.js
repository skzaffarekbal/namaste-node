const fs = require('node:fs');

function writeDataToFile(fileName, content) {
  try {
    fs.writeFileSync('./data/' + fileName, JSON.stringify(content), 'utf8');
    console.log('File written successfully.');
  } catch (error) {
    console.error('Error writing file:', error);
  }
}

function getPostData(req) {
  return new Promise((resolve, reject) => {
    try {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk.toString();
      });
      req.on('end', () => {
        resolve(body);
      });
    } catch (error) {
      reject(error);
    }
  });
}

module.exports = { writeDataToFile, getPostData };
