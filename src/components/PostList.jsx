import React from 'react';
import PostItem from './postItem';

const PostList = ({ posts }) => {
  if (!posts || posts.length === 0) {
    return <p>投稿がありません。</p>;
  }

  return (
    <div className="post-list">
      {posts.map(post => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;