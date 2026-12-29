import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthCheck from './services/authCheck';
import Signup from './pages/signup';
import ResetPassword from './pages/resetPassword';
import Login from './pages/login';
import Home from './pages/home';
import Chat from './components/chat';
import ChatList from './components/ChatList';
import AllPosts from './pages/allPosts';
import NewPosts from './pages/newPosts';
import PostContent from './pages/postContent';
import MyPosts from './pages/myPosts';
import Profile from './pages/profile';
import PostDetail from './pages/postDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <AuthCheck>
          <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/reset" element={<ResetPassword />} />
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<ChatList />} />
            <Route path="/chat/:chatId" element={<Chat />} />
            <Route path="/allPosts" element={<AllPosts />} />
            <Route path="/allPosts/:category" element={<AllPosts />} />
            <Route path="/newPosts" element={<NewPosts />} />
            <Route path="/postContent" element={<PostContent />} />
            <Route path="/myPosts" element={<MyPosts />} />
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="/profile" element={<Profile />} />
            {/* Unknown address: go home instead of showing a blank page. */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthCheck>
      </div>
    </Router>
  );
}

export default App;
