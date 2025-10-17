import React, { useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../config/firebase-config";
import { useNavigate } from "react-router-dom";

function useAuth(requireAuth = false, redirectPath='/login') {
    const [user, loading, error] = useAuthState(auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && requireAuth && !user) {
            navigate(redirectPath);
        }
    }, [user, loading, navigate, requireAuth, redirectPath]);

    return { user, loading, error };
};

export default useAuth;