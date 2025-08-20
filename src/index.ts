
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// Type for the fetch function
type FetchPost = (id: number) => Promise<Post>;

import { fetchPost } from './api';
import {
  createFileSync,
  readFileSync,
  updateFileSync,
  deleteFileSync,
  createFileAsync,
  readFileAsync,
  updateFileAsync,
  deleteFileAsync,
  createFileStream,
  readFileStream,
  updateFileStream,
  deleteFileStream
} from './file-operations';
export { main, multipleApi };
async function main(): Promise<void> {
  try {
    const postId = 1;
    const post: Post = await fetchPost(postId);
    console.log('Fetched Post:', post);
  } catch (error) {
    console.error('Error:', (error as Error).message);
  }
}


async function multipleApi(): Promise<void> {
  try {
    const postIds: number[] = [1, 2, 3];
    // Call APIs in parallel
    const posts: Post[] = await Promise.all(postIds.map(id => fetchPost(id)));
    console.log('Fetched Posts:', posts);
  } catch (error) {
    console.error('Error:', (error as Error).message);
  }
}

main();
multipleApi();



// --- Synchronous Operations ---
console.log('Synchronous Operations:');
createFileSync('This is a sample file (Sync).');
console.log('Read File (Sync):', readFileSync());
updateFileSync(' Added new content (Sync).');
console.log('Updated File (Sync):', readFileSync());
deleteFileSync();

// --- Asynchronous Operations ---
console.log('\nAsynchronous Operations:');
createFileAsync('This is a sample file (Async).').then(() => {
  readFileAsync().then((content) => {
    console.log('Read File (Async):', content);
    updateFileAsync(' Added new content (Async).').then(() => {
      readFileAsync().then((updatedContent) => {
        console.log('Updated File (Async):', updatedContent);
        deleteFileAsync();
      });
    });
  });
});

// --- Stream-Based Operations ---
console.log('\nStream-Based Operations:');
createFileStream('This is a sample file (Stream).');
setTimeout(() => {
  readFileStream();
  updateFileStream(' Added new content (Stream).');
  setTimeout(() => {
    readFileStream();
    deleteFileStream();
  }, 1000);
}, 1000);

