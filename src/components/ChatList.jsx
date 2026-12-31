import React from "react";
import { Link } from "react-router-dom";
import { auth, db } from "../config/firebase-config";
import { collection, query, where } from "firebase/firestore";
import { useCollection } from "react-firebase-hooks/firestore";
import PageHeader from "./PageHeader";
import Footer from "./Footer";

// Milliseconds of a Firestore timestamp (0 while the server time is still pending)
const ms = (t) => t?.toMillis?.() ?? 0;

function ChatList() {
  const uid = auth.currentUser.uid;

  // No orderBy here on purpose: array-contains + orderBy needs a composite index.
  // Sort in the browser below instead (fine for a small number of chats).
  const [snapshot, loading, error] = useCollection(
    query(
      collection(db, "chats"),
      where("participants", "array-contains", uid),
    ),
    { idField: "id" },
  );
  if (error) console.error("chat list error:", error); //  look for permission-denied here

  const chats = (snapshot?.docs ?? []).map((d) => ({ id: d.id, ...d.data() }));

  const list = chats
    .filter((c) => c.lastMessage) // hide chats with no message
    .sort((a, b) => ms(b.updatedAt) - ms(a.updatedAt)); //newest first

  // Unread = last message is from the other party and newer than my last visit
  const isUnread = (c) =>
    c.lastSenderId &&
    c.lastSenderId !== uid &&
    ms(c.updatedAt) > ms(c.lastRead?.[uid]);

  return (
    <>
      <PageHeader title="チャット" to="/" />
      <section className="service">
        {loading && <p className="empty-note">読み込み中...</p>}
        {error && (
          <p className="empty-note">
            チャットを読み込めませんでした。
            <br />({error.code})
          </p>
        )}
        {!loading && !error && list.length === 0 && (
          <p className="empty-note">
            まだチャットはありません。
            <br />
            気になる依頼から連絡してみましょう。
          </p>
        )}
        <div className="service-list">
          {list.map((chat) => (
            <Link key={chat.id} to={`/chat/${chat.id}`} className="chat-row">
              <div className="avatar">
                {(chat.postTitle || "?").slice(0, 1)}
              </div>
              <div className="chat-row-text">
                <h2>{chat.postTitle}</h2>
                <p>{chat.lastMessage}</p>
              </div>
              {isUnread(chat) && (
                <span className="unread-dot" aria-label="未読" />
              )}
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default ChatList;
