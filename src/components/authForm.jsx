import React, { useState, useEffect } from 'react';
import { auth } from '../config/firebase-config';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import GoogleSignIn from './googleSignIn';
import appLogo from '../assets/logo.png';

function AuthForm({ mode }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [formLoading, setFormLoading] = useState(false);
    const navigate = useNavigate();
    const [user, authLoading] = useAuthState(auth);

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        if (mode === 'signup' && password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        try {
            setFormLoading(true);
            if (mode === 'signup') {
                await createUserWithEmailAndPassword(auth, email, password);
            } else {
                await signInWithEmailAndPassword(auth, email, password);
            }
        } catch (error) {
            let errorMessage = mode === 'signup' ? 'Failed to create an account' : 'Failed to log in';

            switch (error.code) {
                case 'auth/email-already-in-use':
                    errorMessage = 'Email already exists';
                    break;
                case 'auth/weak-password':
                    errorMessage = 'Password should be at least 6 characters';
                    break;
                case 'auth/invalid-credentials':
                    errorMessage = 'Invalid email or password';
                    break;
                default:
                    errorMessage = error.message;
            }
            setError(errorMessage);
        } finally {
            setFormLoading(false);
        }
    }

    if (authLoading) {
        return <div>Loading...</div>
    }

    return (
        <div className="auth-container">
                <div className="auth-logo">
                    <img src={appLogo} alt='Logo' />
                </div>
                <h2>{mode === 'signup' ? '新規登録する' : 'ログインする'}</h2>
                {error && <div className="error-message">{error}</div>}

            <div className="auth-form">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="email"
                            value={email}
                            placeholder="メールアドレス / 電話番号"
                            autoComplete="username"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <input
                            type="password"
                            value={password}
                            placeholder="パスワード"
                            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {mode === 'signup' && (
                        <div className="form-group">
                            <input
                                type="password"
                                value={confirmPassword}
                                placeholder="パスワード確認"
                                autoComplete="new-password"
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>
                    )}

                    <button disabled={formLoading} type="submit" className="submit-btn">
                        {formLoading ? mode === 'signup' ? '登録中...' : 'ログイン中...' : mode === 'signup' ? '新規登録' : 'ログイン'}
                    </button>

                    {mode ==='login' && (
                        <div className="forgot-password">
                            <Link to="/reset">パスワードをお忘れですか？</Link>
                        </div>
                    )}
                </form>

                <div className="auth-switch">
                    {mode === 'signup' ? (<>アカウントお持ちの方<Link to='/login'>ログインする</Link></>) : (<>新しいアカウントを作成する方<Link to='/signup'>新規登録する</Link></>)}
                </div>
            </div>

            <p className="or-text">または</p>

            <GoogleSignIn />

            <button className="line-btn">
                {mode === 'signup' ? (<>LINEで新規登録</>) : (<>LINEでログイン</>)}
            </button>

            <button className="apple-btn">
                {mode === 'signup' ? (<>Appleでサインイン</>) : (<>Appleでサインイン</>)}
            </button>
        </div>
    );
}

export default AuthForm;