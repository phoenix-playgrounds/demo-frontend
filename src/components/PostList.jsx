import React, { useEffect, useState } from 'react';
import { fetchPosts, deletePost } from '../api/posts';

const PostList = ({ onEdit }) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            setLoading(true);
            const data = await fetchPosts();
            setPosts(data);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this post?')) return;
        try {
            await deletePost(id);
            setPosts(posts.filter(post => post.id !== id));
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="post-list">
            <div className="header">
                <h2>Posts</h2>
            </div>
            {posts.length === 0 ? (
                <p>No posts found.</p>
            ) : (
                <ul className="posts">
                    {posts.map(post => (
                        <li key={post.id} className="post-item">
                            <h3>{post.title}</h3>
                            <p>{post.content.substring(0, 100)}...</p>
                            <div className="actions">
                                <button onClick={() => onEdit(post)}>Edit</button>
                                <button onClick={() => handleDelete(post.id)} className="delete-btn">Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default PostList;
