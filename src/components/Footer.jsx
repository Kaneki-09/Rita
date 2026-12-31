import React from "react";
import { Link } from "react-router-dom";
import useUnreadChats from "../hooks/useUnreadChats";

// Bottom tab bar, shared by Home, lists, chat inbox and the dashboard.
export default function Footer() {
  const unread = useUnreadChats();

  return (
    <footer className="footer">
      <nav className="footer-nav">
        <Link to="/" className="nav-item">
          <img src="/home.svg" alt="ホーム" className="icon-img" />
        </Link>
        <Link to="/allPosts" className="nav-item btn-right">
          <img src="/karenda-.svg" alt="投稿一覧" className="icon-img" />
        </Link>

        <div className="nav-center">
          <Link to="/newPosts" className="add-btn">
            <img src="/puras.svg" alt="新規投稿" />
          </Link>
        </div>

        <Link to="/chat" className="nav-item btn-left">
          <img src="/to-ku.svg" alt="チャット" className="icon-img" />
          {unread > 0 && <span className="badge">{unread}</span>}
        </Link>
        <Link to="/profile" className="nav-item">
          <img src="/ningen.svg" alt="マイページ" className="icon-img" />
        </Link>
      </nav>
    </footer>
  );
}
