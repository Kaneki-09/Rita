import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase-config';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useMyPosts from '../hooks/useMyPosts';
import Footer from '../components/Footer';

// Rows of the dashboard menu: [link, label, small hint]
const MENU = [
    ['/myPosts', '自分の投稿', '投稿した依頼を見る・削除する'],
    ['/newPosts', '依頼を作成する', '新しいお手伝いやスキルを投稿'],
    ['/allPosts', '投稿一覧', 'みんなの依頼を見る'],
    ['/chat', 'チャット', 'やり取りの一覧'],
];

function Profile() {
    const navigate = useNavigate();
    const { user, loading } = useAuth();
    const { posts: myPosts } = useMyPosts();

    if (loading) {
        return <p className="empty-note">読み込み中...</p>;
    }

    async function handleLogout() {
        try {
            await signOut(auth);
            navigate('/login');
        } catch (error) {
            console.error('Failed to log out:', error);
        }
    }

    const name = user?.displayName || user?.email || '';

    return (
        <>
            <section className="profile-top">
                {user?.photoURL ? (
                    <img className="profile-avatar" src={user.photoURL} alt="" />
                ) : (
                    <div className="profile-avatar">{name.slice(0, 1).toUpperCase()}</div>
                )}
                <h1>{name}</h1>
                {user?.displayName && <p>{user.email}</p>}
                <Link to="/myPosts" className="profile-stat">
                    <strong>{myPosts.length}</strong>
                    <span>投稿</span>
                </Link>
            </section>

            <section className="profile-menu">
                {MENU.map(([to, label, hint]) => (
                    <Link key={to} to={to} className="menu-row">
                        <span>
                            <strong>{label}</strong>
                            <small>{hint}</small>
                        </span>
                        <span aria-hidden="true">›</span>
                    </Link>
                ))}
                <button type="button" onClick={handleLogout} className="logout-button">
                    ログアウト
                </button>
            </section>

            <Footer />
        </>
    );
}

export default Profile;
