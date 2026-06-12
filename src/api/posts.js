const API_ENDPOINT = import.meta.env.VITE_API_ENDPOINT;

export const fetchPosts = async () => {
  const response = await fetch(`${API_ENDPOINT}/posts`);
  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }
  return response.json();
};

export const fetchPost = async (id) => {
  const response = await fetch(`${API_ENDPOINT}/posts/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch post');
  }
  return response.json();
};

export const createPost = async (post) => {
  const response = await fetch(`${API_ENDPOINT}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ post }),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create post');
  }
  return response.json();
};

export const updatePost = async (id, post) => {
  const response = await fetch(`${API_ENDPOINT}/posts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ post }),
  });
  if (!response.ok) {
     const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to update post');
  }
  return response.json();
};

export const deletePost = async (id) => {
  const response = await fetch(`${API_ENDPOINT}/posts/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete post');
  }
  return true;
};
