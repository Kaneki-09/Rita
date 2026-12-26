import React, { useState, useRef, useEffect } from 'react';

import { auth, db } from '../config/firebase-config';
import { collection, orderBy, limit, serverTimestamp, addDoc, query as firestoreQuery } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

import { useCollectionData } from 'react-firebase-hooks/firestore';

function Chat() {
    const navigate = useNavigate();

    const handleHomeClick = () => {
        navigate('/');
    }

    return (
        <div className="chat-container">
            <header>
                <button className="home-button" onClick={handleHomeClick}>◀︎</button>
                <h1>⚛️🔥💬</h1>
            </header>
            <section>
                <ChatRoom />
            </section>
        </div>
    )
}

function ChatRoom() {
    const dummy = useRef();
    const messagesRef = collection(db, 'messages');
    const queryMessages = firestoreQuery(messagesRef, orderBy('createdAt'), limit(25));

    const [messages] = useCollectionData(queryMessages, { idField: 'id' });

    const [formValue, setFormValue] = useState('');

    const sendMessage = async (e) => {
        e.preventDefault();

        const { uid, photoURL } = auth.currentUser;

        await addDoc(messagesRef, {
            text: formValue,
            createdAt: serverTimestamp(),
            uid,
            photoURL
        })

        setFormValue('');
    }

    useEffect(() => {
        dummy.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (<>
        <main>
            {messages && messages.map(msg => <ChatMessage key={msg.id} message={msg} />)}
            <span ref={dummy}></span>
        </main>

        <form className="send-message" onSubmit={sendMessage}>
            <input value={formValue} onChange={(e) => setFormValue(e.target.value)} placeholder="say something nice" />
            <button type="submit" disabled={!formValue} >🕊️</button>
        </form>
    </>)
}

function ChatMessage(props) {
    const { text, uid, photoURL } = props.message;
    const messageClass = uid === auth.currentUser.uid ? 'sent' : 'received';

    return (<div className={`message ${messageClass}`}>
        {photoURL ?(
            <img src={photoURL} alt="" />
        ) : (
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#6b4f3f", color: "#fff", display: "grid", placeItems: "center" }}>
                {uid.slice(0, 1).toUpperCase()}
            </div>
        ) 
        }
        <p>{text}</p>
    </div>)
}

export default Chat;