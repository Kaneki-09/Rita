import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase-config';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

function Profile() {
        const navigate = useNavigate();
    const { user, loading } = useAuth(true);

    if (loading) {
        return <div>Loading...</div>;
    }

        async function handleLogout() {
        try {
            await signOut(auth);

            navigate('/login');
        } catch (error) {
            console.error('Failed to log out:', error);
        }
        }

    return (
        <>
                    <div className="home-container">
            <h2>Welcome to Your Dashboard!</h2>
            <p>You are logged in as: {user?.email}</p>

            <div className="chat-link">
                <Link to='/chat'>Let's chat</Link>
            </div>

            <div className="allposts-link">
                <Link to='/allPosts'>See all posts</Link>
            </div>

            <div className="newpost-link">
                <Link to='/newPosts'>Create a new post</Link>
            </div>

            <div className="postlist-link">
                <Link to='/postContent'>Your posts</Link>
            </div>

            <button onClick={handleLogout} className="logout-button" >
                Log Out
            </button>
            </div>

        {/* フッター */}
        <footer className="footer">
            <nav className="footer-nav">
                <Link to="/" className="nav-item"><img src="/home.svg" alt="ホーム" className="icon-img" /></Link>
                <Link to="/" className="nav-item btn-right"><img src="/karenda-.svg" alt="ホーム" className="icon-img" /></Link>

                <div className="nav-center">
                    <Link to='/newPosts' className="add-btn"><img src="/puras.svg" alt="" /></Link>
                </div>

                <Link to="/chat" className="nav-item btn-left"><img src="/to-ku.svg" alt="ホーム" className="icon-img" /></Link>
                <Link to='/profile' className="nav-item">
                    <img src="/ningen.svg" alt="ホーム" className="icon-img" />
                </Link>
            </nav>
        </footer>
        </>
    )
}

export default Profile;