import React from 'react';
import PostItem from './postItem';

const PostList = ({ posts, loading }) => {
    if (loading) return <p className="empty-note">読み込み中...</p>;
    if (posts.length === 0) return <p className="empty-note">投稿がありません。</p>;
    return (
        <div className="service-list">
            {posts.map((post) => <PostItem key={post.id} post={post} />)}
        </div>
    );
};

export default PostList;
