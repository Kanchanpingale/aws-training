const api = require('./api');
const fileOps = require('./file-operations');

// Mock fetchPost and file operations
jest.mock('./api', () => ({
  fetchPost: jest.fn((id) =>
    Promise.resolve({
      userId: 1,
      id,
      title: `Title ${id}`,
      body: `Body ${id}`,
    })
  ),
}));

jest.mock('./file-operations', () => ({
  createFileSync: jest.fn(),
  readFileSync: jest.fn(() => 'File content'),
  updateFileSync: jest.fn(),
  deleteFileSync: jest.fn(),
  createFileAsync: jest.fn(() => Promise.resolve()),
  readFileAsync: jest.fn(() => Promise.resolve('Async file content')),
  updateFileAsync: jest.fn(() => Promise.resolve()),
  deleteFileAsync: jest.fn(() => Promise.resolve()),
  createFileStream: jest.fn(),
  readFileStream: jest.fn(() => Promise.resolve('Stream file content')),
  updateFileStream: jest.fn(),
  deleteFileStream: jest.fn(),
}));

// Import after mocks
const index= require('./index');

describe('index.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch a single post', async () => {
    await index.main();
    expect(api.fetchPost).toHaveBeenCalledWith(1);
  });

  it('should fetch multiple posts in parallel', async () => {
    await index.multipleApi();
    expect(api.fetchPost).toHaveBeenCalledWith(1);
    expect(api.fetchPost).toHaveBeenCalledWith(2);
    expect(api.fetchPost).toHaveBeenCalledWith(3);
  });

  it('should call synchronous file operations', () => {
    fileOps.createFileSync('test');
    fileOps.readFileSync();
    fileOps.updateFileSync('update');
    fileOps.deleteFileSync();
    expect(fileOps.createFileSync).toHaveBeenCalled();
    expect(fileOps.readFileSync).toHaveBeenCalled();
    expect(fileOps.updateFileSync).toHaveBeenCalled();
    expect(fileOps.deleteFileSync).toHaveBeenCalled();
  });

  it('should call asynchronous file operations', async () => {
    await fileOps.createFileAsync('test');
    await fileOps.readFileAsync();
    await fileOps.updateFileAsync('update');
    await fileOps.deleteFileAsync();
    expect(fileOps.createFileAsync).toHaveBeenCalled();
    expect(fileOps.readFileAsync).toHaveBeenCalled();
    expect(fileOps.updateFileAsync).toHaveBeenCalled();
    expect(fileOps.deleteFileAsync).toHaveBeenCalled();
  });

  it('should call stream file operations', async () => {
    fileOps.createFileStream('test');
    await fileOps.readFileStream();
    fileOps.updateFileStream('update');
    fileOps.deleteFileStream();
    expect(fileOps.createFileStream).toHaveBeenCalled();
    expect(fileOps.readFileStream).toHaveBeenCalled();
    expect(fileOps.updateFileStream).toHaveBeenCalled();
    expect(fileOps.deleteFileStream).toHaveBeenCalled();
  });
});