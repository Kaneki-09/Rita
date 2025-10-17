import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase-config';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import headerLogo from '../assets/logo.png';
import searchBtn from '../assets/search.png';
import pin from '../assets/pin.png';

function Home() {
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

    return (<>
        <header className="header">
            <div className="header__inner">
                <div className="header__inner">
                    <img src={headerLogo} alt="ロゴ" />
                </div>
                <img src={searchBtn} alt="検索" />
            </div>
        </header>

        <main className="main">
            <div className="catagory">
                <div className="place-search"><img src={pin} alt="ピン" /></div>
            </div>
        </main>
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
    </>
    );
}

export default Home;