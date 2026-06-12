import { useState } from 'react'
import './App.css'
import PostList from './components/PostList';
import PostForm from './components/PostForm';

function App() {
  const [view, setView] = useState('list'); // 'list', 'create', 'edit'
  const [currentPost, setCurrentPost] = useState(null);

  const handleCreate = () => {
    setCurrentPost(null);
    setView('create');
  };

  const handleEdit = (post) => {
    setCurrentPost(post);
    setView('edit');
  };

  const handleSave = () => {
    setView('list');
    setCurrentPost(null);
  };

  const handleCancel = () => {
    setView('list');
    setCurrentPost(null);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Phoenix Posts</h1>
        {view === 'list' && (
          <button onClick={handleCreate} className="create-btn">
            Create New Post
          </button>
        )}
      </header>
      <main>
        {view === 'list' && (
          <PostList onEdit={handleEdit} />
        )}
        {(view === 'create' || view === 'edit') && (
          <PostForm
            post={currentPost}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}
      </main>
    </div>
  )
}

export default App
