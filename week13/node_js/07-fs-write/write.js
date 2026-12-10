const { promises: fsp } = require('fs');

async function writeDemo() {
  // Write (creates or overwrites):
  await fsp.writeFile('output.txt', 'Hello World!', 'utf8');

  // Append (adds to existing file):
  await fsp.appendFile('log.txt', 'New log entry\n', 'utf8');

  // Check if file exists:
  try {
    await fsp.access('output.txt');
    console.log('File exists');
  } catch {
    console.log('File not found');
  }

  // List directory contents:
  const files = await fsp.readdir('./');
  console.log(files);
}
writeDemo();
