import React from 'react';
import { Link } from 'react-router-dom';

const yen = (p) => (p == null ? '金額未設定' : `¥${Number(p).toLocaleString()}`);

//  Photo on top, details below. The category sits on the photo as a small label.
const PostItem = ({ post }) => (
  <Link to={`/posts/${post.id}`} className="service-block">
    <div className="service-img-wrap">
      <p>{post.category}</p>
      {post.image ? (
        <img 
        src={post.image}
        alt=""
        onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      ) : (
        <div className="service-noimage" />
      )}
    </div>
    <div className="service-text">
      <h1>{post.content}</h1>
      <p>{[post.place, post.time ? `${post.time}分` : null].filter(Boolean).join(' ・ ')}</p>
      <h2>{yen(post.price)}</h2>
    </div>
  </Link>
);

export default PostItem;