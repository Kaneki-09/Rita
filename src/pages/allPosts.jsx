import React, { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { auth, db } from '../config/firebase-config';
import { useNavigate } from 'react-router-dom';

const getStrTime = (time) => {
    if (!time) return 'N/A';
    // Firestore Timestamp has toDate(), otherwise accept number/string
    const date = typeof time?.toDate === 'function' ? time.toDate() : new Date(time);
    return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}:${String(date.getSeconds()).padStart(2,'0')}`;
}

const AllPosts = () => {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        console.log('currentUser', auth.currentUser);
        const q = query(collection(db, 'posts'), orderBy('created_at', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }, (err) => {
            console.error('Failed to load posts:', err);
        });

        return () => unsubscribe();
    }, []);

    const fmtPrice = (p) => {
        if (p == null) return "なし";
        try {
            return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(p);
        } catch {
            return String(p);
        }
    }

    return (
        <>
            <button type="button" className="return-btn" onClick={() => navigate('/profile')}>＜</button>
            <p>投稿一覧</p>
            {posts.map((post) => (
                <div className='post' key={post.id}>
                    <div className="show-image">
                        {post.image ? <img src={post.image} alt="post" style={{maxWidth:200}} /> : "画像: なし"}
                    </div>
                    <div className='title'>
                        タイトル：{post.title}
                    </div>
                    <div className='content'>
                        内容：{post.content}
                    </div>
                    <div className='time'>
                        時間:{post.time}分~
                    </div>
                    <div className='price'>
                        金額：{fmtPrice(post.price)}
                    </div>
                    <div className='created_at'>
                        投稿日：{getStrTime(post.created_at)}
                    </div>
                </div>
            ))}
        </>
    );
}

export default AllPosts;