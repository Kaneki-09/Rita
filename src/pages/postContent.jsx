import React, { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase-config";
import { useNavigate } from "react-router-dom";

const toDisplayTime = (time) => {
  if (!time) return "N/A";

  const date = typeof time?.toDate === "function" ? time.toDate() : new Date(time);
  if (isNaN(date.getTime())) return "N/A";
  return date.toLocaleString();
}

const PostContent = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      const querySnapshot = await getDocs(collection(db, "posts"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(data);
      setFilteredPosts(data);
    };
    fetchPosts();
  }, []);

  // 🔍 検索処理
  const handleSearch = () => {
    const keyword = search.toLowerCase();
    const results = posts.filter((post) => {
      const title = (post.title || "").toString().toLowerCase();
      const content = (post.content || "").toString().toLowerCase();
      const tagsMatch = Array.isArray(post.tags) && post.tags.some((tag) => (tag || "").toString().toLowerCase().includes(keyword));
      return title.includes(keyword) || content.includes(keyword) || tagsMatch;
    });
    setFilteredPosts(results);
  };

  // 🔄 リセット処理
  const handleReset = () => {
    setFilteredPosts(posts);
    setSearch("");
  };

  return (
    <>
      <button type="button" className="return-btn" onClick={() => navigate('/')}>＜</button>
      <p>検索</p>
      <input
        type="text"
        placeholder="キーワードを入力"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>検索</button>
      <button onClick={handleReset}>リセット</button>

      <p>投稿一覧</p>
      {filteredPosts.map((post) => (
        <div key={post.id}>
          <p>タイトル：{post.title ?? "なし"}</p>
              <p>内容：{post.content ?? "なし"}</p>
              <p>タグ:{Array.isArray(post.tags) ? post.tags.join(', ') : (post.tags ?? "なし")}</p>
          <p>投稿日：{toDisplayTime(post.created_at)}</p>
          <hr />
        </div>
      ))}
    </>
  );
};

export default PostContent;