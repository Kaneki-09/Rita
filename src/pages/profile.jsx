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
                <Link to='/newPost'>Create a new post</Link>
            </div>

            <div className="postlist-link">
                <Link to='/postList'>Your posts</Link>
            </div>

            <button onClick={handleLogout} className="logout-button" >
                Log Out
            </button>
            </div>

                    {/* フッター */}
                    <footer className="footer">
                        <nav className="footer-nav">
                            <Link to="/" className="nav-item"><img src="/home.svg" alt="ホーム" className="icon-img" /></Link>
                            <button type="button" className="nav-item" aria-label="calendar" onClick={(e) => e.preventDefault()}>
                                <img src="/karenda-.svg" alt="ホーム" className="icon-img" />
                            </button>

                            <div className="nav-center">
                                <Link to='/newPost' className="add-btn"><img src="/puras.svg" alt="" /></Link>
                            </div>

                            <Link to="/chat" className="nav-item"><img src="/to-ku.svg" alt="ホーム" className="icon-img" /></Link>
                            <Link to='/profile' className="nav-item">
                                <img src="/ningen.svg" alt="ホーム" className="icon-img" />
                            </Link>
                        </nav>
                    </footer>
        </>
    )
}

export default Profile;