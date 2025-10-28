import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase-config";
import { useNavigate } from "react-router-dom";

const PostList = () => {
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
      setFilteredPosts(data); // 初期状態では全件表示
    };
    fetchPosts();
  }, []);

  // 🔍 検索ボタンを押したら実行
  const handleSearch = () => {
    const keyword = search.toLowerCase();
    const results = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(keyword) ||
        post.content.toLowerCase().includes(keyword) ||
        (post.tags && post.tags.some(tag => tag.toLowerCase().includes(keyword)))
    );
    setFilteredPosts(results);
  };

  // 🔄 リセット（全件表示に戻す）
  const handleReset = () => {
    setFilteredPosts(posts);
    setSearch("");
  };

  return (
    <>
      <button type="button" className="return-btn" onClick={() => navigate('/profile')}>＜</button>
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
          <p>タイトル：{post.title}</p>
              <p>内容：{post.content}</p>
              <p>タグ:{post.tags}</p>
          <p>投稿日：{new Date(post.created_at).toLocaleString()}</p>
          <hr />
        </div>
      ))}
    </>
  );
};

export default PostList;