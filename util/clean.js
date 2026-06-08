'use strict';

const fs = require('fs');
const path = require('path');

const target = path.join(__dirname, '..', 'src');

if (fs.rmSync) {
  fs.rmSync(target, { recursive: true, force: true });
} else if (fs.existsSync(target)) {
  fs.rmdirSync(target, { recursive: true });
}
