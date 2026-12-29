import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../config/firebase-config';

// The login form links here ("パスワードをお忘れですか？").
function ResetPassword() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            await sendPasswordResetEmail(auth, email);
            // Same wording whether or not the address exists, so nobody can
            // use this form to find out which emails are registered.
            setMessage('登録されている場合、パスワード再設定用のメールを送信しました。');
        } catch (err) {
            console.error(err);
            setError('メールを送信できませんでした。アドレスを確認してください。');
        }
    }

    return (
        <div className="auth-container">
            <h2>パスワードの再設定</h2>
            {error && <div className="error-message">{error}</div>}
            {message && <div className="success-message">{message}</div>}
            <div className="auth-form">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="email"
                            value={email}
                            placeholder="メールアドレス"
                            autoComplete="username"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="submit-btn">再設定メールを送る</button>
                </form>
                <div className="auth-switch"><Link to="/login">ログインに戻る</Link></div>
            </div>
        </div>
    );
}

export default ResetPassword;
