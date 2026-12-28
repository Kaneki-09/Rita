import React from 'react';
import { Link } from 'react-router-dom';

const fmtPrice = (p) => (p == null || p === '' ? '金額未設定' : `¥${Number(p).toLocaleString()}`);

const PostItem = ({ post }) => {
  if (!post) return <div>投稿データがありません。</div>;

  return (
    <Link to={`/post/${post.id}`} className="request-card">
      {post.image ? (
        <img 
        src={post.image}
        alt=""
        onError={(e) => { e.currentTarget.style.display ='none'; }}
        />
      ) : (
        <div className="request-noimage">{post.category}</div>
      )}
      <div className="request-body">
        <span className="request-badge">{post.category}</span>
        <h2>{post.content}</h2>
        <p>{[post.place, post.time ? `${post.time}分` : null].filter(Boolean).join(' ・ ')}</p>
        <strong>{fmtPrice(post.price)}</strong>
      </div>
    </Link>
  );
};

export default PostItem;