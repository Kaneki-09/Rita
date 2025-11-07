import React from 'react';

const getStrTime = (time) => {
  if (!time) return 'N/A';
  const date = typeof time?.toDate === 'function' ? time.toDate() : new Date(time);
  return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}:${String(date.getSeconds()).padStart(2,'0')}`;
};

const fmtPrice = (p) => {
  if (p == null) return "なし";
  try {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(p);
  } catch {
    return String(p);
  }
};

const PostItem = ({ post }) => {
  if (!post) {
    console.log("PostItem: post is undefined or null.");
    return <div>投稿データがありません。</div>;
  } ;

  return (
      <div className="post-card">
        <div className="post-image" style={{ maxWidth: 200 }} >
          {post.image ? <img src={post.image} alt="post" /> : (
                  <div className="no-image">
                    No Image
                  </div>
                )}
        </div>
        <p><strong>タイトル：</strong>{post.title}</p>
                <p><strong>内容：</strong>{post.content}</p>
                <p><strong>金額：</strong>{post.price ?? "なし"}</p>
                <p style={{ fontSize: "12px", color: "#777" }}>
                  投稿日：{getStrTime(post.created_at)}
                </p>
            </div>
  );
};

export default PostItem;
