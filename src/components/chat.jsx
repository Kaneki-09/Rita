import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { auth, db } from '../config/firebase-config';
import {
    collection, doc, addDoc, updateDoc,
    query, orderBy, limit, serverTimestamp,
} from 'firebase/firestore';
import { useCollectionData, useDocumentData } from 'react-firebase-hooks/firestore';

function Chat() {
    const navigate = useNavigate();
    const { chatId } = useParams();   //  from the route /chat/:chatId
    const [chat] = useDocumentData(doc(db, 'chats', chatId));   //  for the title in the header

    return (
        <div className="chat-container">
            <header className="chat-header">
                <button type="button" className="return-btn" aria-label="戻る" onClick={() => navigate('/chat')}>＜</button>
                <h1>{chat?.postTitle || 'チャット'}</h1>
            </header>
            <ChatRoom chatId={chatId} />
        </div>
    );
}

function ChatRoom({ chatId }) {
    const bottomRef = useRef();
    const messagesRef = collection(db, 'chats', chatId, 'messages');

    // Ask for the NEWEST 50 messages (descending). Ascending + limit(50) would
    // return the OLDEST 50, and new messages would vanish once the chat grew.
    const [latest] = useCollectionData(
        query(messagesRef, orderBy('createdAt', 'desc'), limit(50)),
        { idField: 'id' }
    );
    // Reverse so the newest message sits at the bottom, like a normal chat.
    const messages = latest ? [...latest].reverse() : [];

    const [text, setText] = useState('');

    const sendMessage = async (e) => {
        e.preventDefault();
        const body = text.trim();
        if (!body) return;
        setText('');

        const { uid, photoURL } = auth.currentUser;

        try {
            await addDoc(messagesRef, {
                text: body,
                uid,
                photoURL: photoURL ?? null,
                // serverTimestamp() becomes the server's time. Until then Firestore
                // uses an estimate, so the message still shows in the right place.
                createdAt: serverTimestamp(),
            });

            // Keep the chat summary current: the inbox shows these two fields.
            await updateDoc(doc(db, 'chats', chatId), {
                lastMessage: body,
                updatedAt: serverTimestamp(),
            });
        } catch (err) {
            console.error('Failed to send message:', err);
            setText(body);   //  give the text back so nothing is lost
        }
    };

    // Scroll to the newest message whenever the list changes.
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [latest]);

    return (
        <>
            <main className="chat-messages">
                {latest && messages.length === 0 && (
                    <p className="chat-empty">最初のメッセージを送ってみましょう。</p>
                )}
                {messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)}
                <span ref={bottomRef}></span>
            </main>

            <form className="send-message" onSubmit={sendMessage}>
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="メッセージを入力"
                    aria-label="メッセージ"
                />
                <button type="submit" disabled={!text.trim()} aria-label="送信">送信</button>
            </form>
        </>
    );
}

function ChatMessage({ message }) {
    const { text, uid, photoURL } = message;
    // The CSS decides the side (left or right) from this class name.
    const messageClass = uid === auth.currentUser.uid ? 'sent' : 'received';

    return (
        <div className={`message ${messageClass}`}>
            {photoURL ? (
                <img src={photoURL} alt="" />
            ) : (
                // No profile photo: show the first letter of the user id instead.
                <div className="avatar">{uid.slice(0, 1).toUpperCase()}</div>
            )}
            <p>{text}</p>
        </div>
    );
}

export default Chat;
