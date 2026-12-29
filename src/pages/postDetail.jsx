import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { auth } from '../config/firebase-config';
import { getPost, deletePost } from '../services/posts';
import { openChat } from '../services/chats';
import PageHeader from '../components/PageHeader';

// One labelled line; renders nothing when the value is empty.
const Row = ({ label, value }) =>
    value ? <p className="detail-row"><span>{label}</span>{value}</p> : null;

const PostDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(undefined);   //  undefined = loading, null = not found
    const [error, setError] = useState('');

    useEffect(() => {
        getPost(id).then(setPost).catch(() => setPost(null));
    }, [id]);

    if (post === undefined) return <p className="empty-note">読み込み中...</p>;
    if (post === null) {
        return (
            <>
                <PageHeader title="投稿" to="/allPosts" />
                <p className="empty-note">投稿が見つかりません。</p>
            </>
        );
    }

    const isOwner = post.authorId === auth.currentUser?.uid;

    const handleChat = async () => {
        try {
            const chatId = await openChat({ postId: id, post, user: auth.currentUser });
            navigate(`/chat/${chatId}`);
        } catch (err) {
            console.error(err);
            setError('チャットを開けませんでした。');
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('この投稿を削除しますか？')) return;
        try {
            await deletePost(post);
            navigate('/allPosts');
        } catch (err) {
            console.error(err);
            setError('削除できませんでした。');
        }
    };

    return (
        <>
            <PageHeader title="依頼の詳細" />
            <div className="request-detail">
                {post.image && (
                    <img src={post.image} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                )}
                <span className="request-badge">{post.category}</span>
                <h1>{post.content}</h1>

                <div className="detail-card">
                    <Row label="金額" value={post.price != null ? `¥${Number(post.price).toLocaleString()}` : null} />
                    <Row label="所要時間" value={post.time ? `${post.time}分` : null} />
                    <Row label="場所" value={post.place} />
                    <Row label="日程" value={post.dates.join(', ')} />
                    <Row label="詳細" value={post.detail} />
                </div>

                {error && <p className="error-message">{error}</p>}
                {isOwner ? (
                    <button type="button" className="request-contact request-delete" onClick={handleDelete}>
                        この投稿を削除する
                    </button>
                ) : post.authorId ? (
                    <button type="button" className="request-contact" onClick={handleChat}>
                        チャットで連絡する
                    </button>
                ) : (
                    <p className="empty-note">この投稿には連絡できません。</p>
                )}
            </div>
        </>
    );
};

export default PostDetail;
