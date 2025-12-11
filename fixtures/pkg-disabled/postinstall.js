const fs = require('fs');
const path = require('path');

const logPath = path.resolve(__dirname, '../../postinstall.log');
const message = 'pkg-disabled postinstall executed\n';

fs.appendFileSync(logPath, message, 'utf8');
console.log(message.trim(), '->', logPath);
