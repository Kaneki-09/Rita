import { useState, useCallback } from "react";
import { GoogleAuthProvider, signInWithRedirect } from "firebase/auth";
import { auth } from "../config/firebase-config";

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

export default function useGoogleAuth() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const signIn = useCallback(async () => {
        try {
            setError(null);
            setLoading(true);
            // mark that we initiated a redirect sign-in
            sessionStorage.setItem("firebaseRedirect", "1");
            await signInWithRedirect(auth, provider);
            // app will unload here; handle result in AuthCheck/getRedirectResult
        } catch (err) {
            console.error("Google Sign-In initiation error:", err);
            setError(err);
            sessionStorage.removeItem("firebaseRedirect");
            setLoading(false);
        }
    }, []);

    return { signIn, loading, error };
}
