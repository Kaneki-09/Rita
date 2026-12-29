import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../config/firebase-config";

/** The signed-in user. Redirecting is handled in services/authCheck.jsx */
export default function useAuth() {
    const [user, loading, error] = useAuthState(auth);
    return { user, loading, error };
}