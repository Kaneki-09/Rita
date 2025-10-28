import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthCheck from './services/authCheck';
import Signup from './pages/signup';
import Login from './pages/login';
import Home from './pages/home';
import Chat from './components/chat';
import AllPosts from './pages/allPosts';
import NewPost from './pages/NewPost';
import PostList from './pages/postList';
import Profile from './pages/profile';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <AuthCheck>
          <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/allPosts" element={<AllPosts />} />
            <Route path="/newPost" element={<NewPost />} />
            <Route path="/postList" element={<PostList />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </AuthCheck>
      </div>
    </Router>
  );
}

export default App;