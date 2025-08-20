import fs from 'fs';
import path from 'path';

// File path
const filePath = path.join(__dirname, 'example.txt');

// --- Synchronous File Operations ---
export function createFileSync(content: string): void {
  try {
    fs.writeFileSync(filePath, content, { encoding: 'utf8' });
    console.log('File created successfully (sync).');
  } catch (error) {
    console.error('Error creating file (sync):', error);
  }
}

export function readFileSync(): string | undefined {
  try {
    const data = fs.readFileSync(filePath, { encoding: 'utf8' });
    console.log('File read successfully (sync).');
    return data;
  } catch (error) {
    console.error('Error reading file (sync):', error);
  }
}

export function updateFileSync(content: string): void {
  try {
    fs.appendFileSync(filePath, content, { encoding: 'utf8' });
    console.log('File updated successfully (sync).');
  } catch (error) {
    console.error('Error updating file (sync):', error);
  }
}

export function deleteFileSync(): void {
  try {
    fs.unlinkSync(filePath);
    console.log('File deleted successfully (sync).');
  } catch (error) {
    console.error('Error deleting file (sync):', error);
  }
}

// --- Asynchronous File Operations ---
export async function createFileAsync(content: string): Promise<void> {
  try {
    await fs.promises.writeFile(filePath, content, { encoding: 'utf8' });
    console.log('File created successfully (async).');
  } catch (error) {
    console.error('Error creating file (async):', error);
  }
}

export async function readFileAsync(): Promise<string | undefined> {
  try {
    const data = await fs.promises.readFile(filePath, { encoding: 'utf8' });
    console.log('File read successfully (async).');
    return data;
  } catch (error) {
    console.error('Error reading file (async):', error);
  }
}

export async function updateFileAsync(content: string): Promise<void> {
  try {
    await fs.promises.appendFile(filePath, content, { encoding: 'utf8' });
    console.log('File updated successfully (async).');
  } catch (error) {
    console.error('Error updating file (async):', error);
  }
}

export async function deleteFileAsync(): Promise<void> {
  try {
    await fs.promises.unlink(filePath);
    console.log('File deleted successfully (async).');
  } catch (error) {
    console.error('Error deleting file (async):', error);
  }
}

// --- Stream-Based File Operations ---
export function createFileStream(content: string): void {
  const writeStream = fs.createWriteStream(filePath, { encoding: 'utf8' });
  writeStream.write(content);
  writeStream.end();
  writeStream.on('finish', () => {
    console.log('File created successfully (stream).');
  });
  writeStream.on('error', (error) => {
    console.error('Error creating file (stream):', error);
  });
}

export function readFileStream(): void {
  const readStream = fs.createReadStream(filePath, { encoding: 'utf8' });
  readStream.on('data', (chunk) => {
    console.log('File content (stream):', chunk);
  });
  readStream.on('end', () => {
    console.log('File read successfully (stream).');
  });
  readStream.on('error', (error) => {
    console.error('Error reading file (stream):', error);
  });
}

export function updateFileStream(content: string): void {
  const writeStream = fs.createWriteStream(filePath, { flags: 'a', encoding: 'utf8' });
  writeStream.write(content);
  writeStream.end();
  writeStream.on('finish', () => {
    console.log('File updated successfully (stream).');
  });
  writeStream.on('error', (error) => {
    console.error('Error updating file (stream):', error);
  });
}

export function deleteFileStream(): void {
  const writeStream = fs.createWriteStream(filePath, { flags: 'w' });
  writeStream.close();
  fs.unlink(filePath, (error) => {
    if (error) {
      console.error('Error deleting file (stream):', error);
    } else {
      console.log('File deleted successfully (stream).');
    }
  });
}
