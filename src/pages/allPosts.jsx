import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase-config";
import PostList from "../components/PostList";
import Category from "../components/Category";

const AllPosts = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let q;

    if (category) {
      q = query(
        collection(db, "posts"),
        where("category", "==", decodeURIComponent(category)),
        orderBy("created_at", "desc")
      );
    } else {
      q = query(collection(db, "posts"), orderBy("created_at", "desc"));
    }

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const postData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setPosts(postData);
      },
      (err) => console.error("Failed to fetch posts:", err)
    );

    return () => unsubscribe();
  }, [category]);

  return (
    <div className="all-posts-page">
      <button type="button" className="return-btn" onClick={() => navigate("/profile")}>
        ＜
      </button>

      <h1>投稿一覧</h1>
      <Category />
      <PostList posts={posts} />
    </div>
  );
};

export default AllPosts;
