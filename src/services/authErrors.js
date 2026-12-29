const MESSAGES = {
    'auth/email-already-in-use': 'このメールアドレスは既に登録されています。',
    'auth/weak-password': 'パスワードは6文字以上にしてください。',
    'auth/invalid-email': 'メールアドレスの形式が正しくありません。',
    'auth/invalid-credential': 'メールアドレスまたはパスワードが正しくありません。',
    'auth/too-many-requests': '試行回数が多すぎます。しばらくしてからお試しください。',
};

/** Japanese message for a Firebase auth error code. */
export function authErrorMessage(code, mode) {
    return MESSAGES[code] ?? (mode === 'signup' ? 'アカウントを作成できませんでした。' : 'ログインできませんでした。');
}