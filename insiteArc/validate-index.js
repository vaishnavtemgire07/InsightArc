const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/);
if (!match) {
  console.error('No <script> found');
  process.exit(1);
}
const js = match[1];
try {
  new Function(js);
  console.log('JS PARSES OK');
} catch (err) {
  console.error('PARSE ERROR:', err);
  process.exit(1);
}
