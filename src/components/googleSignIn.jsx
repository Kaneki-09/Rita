import React from "react";
import { useLocation } from "react-router-dom";
import useGoogleAuth from "../services/googleAuth";

const GoogleSignIn = () => {
    const { signIn, loading, error } = useGoogleAuth();
    const location = useLocation();
    const isSignup = location.pathname === "/signup";

    return (
        <div className="google-signin">
            {error && <div className="error-message">{String(error)}</div>}
            <button onClick={signIn} className="google-button" disabled={loading}>
                {loading ? "Signing In..." : (isSignup ? "Googleで新規登録" : "Googleでログイン")}
            </button>
        </div>
    );
};

export default GoogleSignIn;