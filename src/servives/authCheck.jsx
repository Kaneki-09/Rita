import React, { useEffect, useRef, useState } from "react";
import { auth } from "../config/firebase-config";
import { Navigate, useLocation } from "react-router-dom";
import { getRedirectResult } from "firebase/auth";
import useAuth from "../hooks/useAuth";

function AuthCheck({ children }) {
  const {user, loading} = useAuth(false);
  const location = useLocation();
  const hasCheckedRedirect = useRef(false);
  const [isCheckingRedirect, setIsCheckingRedirect] = useState(true);

  useEffect(() => {
    const handleRedirect = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result) {
          console.log("Redirect sign-in successful", result.user);
        }
      } catch (error) {
        console.error("Error handling redirect result:", error);
      } finally {
        setIsCheckingRedirect(false);
      }
    };

    if (!hasCheckedRedirect.current) {
      handleRedirect();
      hasCheckedRedirect.current = true;
    }
  }, []);

  const isAuthRoute = ["/login", "/signup"].includes(location.pathname);

  if (loading || isCheckingRedirect) {
    return <div className="loading-container">Loading...</div>;
  }

  if (user && isAuthRoute) return <Navigate to="/" replace />;

  if (!user && !isAuthRoute) return <Navigate to="/login" replace />;

  return children;
}

export default AuthCheck;
