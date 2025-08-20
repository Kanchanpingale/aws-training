import axios from 'axios';

// TypeScript interface for a dummy API response (using JSONPlaceholder)
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// Function to fetch a post by ID
export async function fetchPost(postId: number): Promise<Post> {
  try {
    const response = await axios.get<Post>(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch post with ID ${postId}`);
  }
}
