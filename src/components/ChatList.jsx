import React from 'react';
import { Link } from 'react-router-dom';
import { auth, db } from '../config/firebase-config';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { useCollectionData } from 'react-firebase-hooks/firestore';
import PageHeader from './PageHeader';
import Footer from './Footer';

function ChatList() {
    // "array-contains" finds chats where my uid is one of the participants.
    // Combined with orderBy this needs a composite index. The first time it
    // runs, the browser console shows a link that creates it in one click.
    const [chats, loading] = useCollectionData(
        query(
            collection(db, 'chats'),
            where('participants', 'array-contains', auth.currentUser.uid),
            orderBy('updatedAt', 'desc'),
        ),
        { idField: 'id' }
    );

    return (
        <>
            <PageHeader title="チャット" to="/" />
            <section className="service">
                {loading && <p className="empty-note">読み込み中...</p>}
                {!loading && (!chats || chats.length === 0) && (
                    <p className="empty-note">まだチャットはありません。<br />気になる依頼から連絡してみましょう。</p>
                )}
                <div className="service-list">
                    {chats?.map((chat) => (
                        <Link key={chat.id} to={`/chat/${chat.id}`} className="chat-row">
                            <div className="avatar">{(chat.postTitle || '?').slice(0, 1)}</div>
                            <div className="chat-row-text">
                                <h2>{chat.postTitle}</h2>
                                <p>{chat.lastMessage}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
            <Footer />
        </>
    );
}

export default ChatList;
