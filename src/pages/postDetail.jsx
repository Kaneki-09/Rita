import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link} from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase-config';

const Row = ({ label, value }) => 
    value ? (
        <p className="detail-row"><span>{label}</span>{value}</p>
    ) : null;

const PostDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(undefined);

    useEffect(() => {
        getDoc(doc(db, 'posts', id)).then((snap) => 
            setPost(snap.exits() ? snap.data() : null)
        );
    }, [id]);

    if (post === undefined) return <p>読み込み中...</p>;
    if (post === null) return <p>投稿が見つかりません。</p>;

    return (
        <div className="request-detail">
            <button type="button" className="return-btn" onClick={() => navigate(-1)}>＜</button>
            {post.image && <img src={post.image} alt="" onError={(e) => {e.currentTarget.style.display = 'none';}} />}
            <span className="request-badge">{post.category}</span>
            <h1>{post.content}</h1>
            <Row label="金額" value={post.price != null ? `¥${Number(post.price).toLocaleString()}` : null} />
            <Row label="所要時間" value={post.time ? `${post.time}分` : null} />
            <Row label="場所" value={post.place} />
            <Row label="日程" value={Array.isArray(post.dates) ? post.dates.join(', ') : post.dates} />
            <Row label="詳細" value={post.detail} />
            <Link to="/chat" className="request-contact">チャットで連絡する</Link>
        </div>
    );
};

export default PostDetail;