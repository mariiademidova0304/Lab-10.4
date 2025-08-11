import { useState } from 'react'
import './App.css'
import { Link, Route, Routes } from 'react-router-dom';
import PostsPage from './assets/pages/PostsPage';
import PostPage from './assets/pages/PostPage';

function App() {

  const NotFoundPage = () => <h2>404 - Page Not Found</h2>;

  return (
    <div>
      <nav>
        <ul style={{listStyle:'none'}}>
          <li><Link to="/blog">Blog</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<PostsPage />} />
        <Route path="/blog" element={<PostsPage />} />
        <Route path="/blog/:postSlug" element={<PostPage />} />
        <Route path="*" element={<NotFoundPage />} /> {/* Fallback for unmatched routes */}
      </Routes>
    </div>
  )
}

export default App
