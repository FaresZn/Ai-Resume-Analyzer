import {usePuterStore} from "~/lib/puter";
import {useStore} from "zustand/react";
import {useEffect} from "react";
import {useLocation, useNavigate} from "react-router";

export const meta =() => ([
    {title: 'Resumind | Auth'},
    {name:'description', content:'log into your account'},
])

const Auth = () => {
    if (typeof window === "undefined") return null;

    const { isLoading, auth } = usePuterStore();

    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const next = params.get("next") || "/";

    const navigate = useNavigate();

    useEffect(() => {
        if (auth.isAuthenticated) {
            navigate(next);
        }
    }, [auth.isAuthenticated, next]);

    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen flex flex-col justify-center items-center">
            <div className="gradient-border shadow-lg">
                <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <h1>Welcome</h1>
                        <h2>Log In to Continue Your Job Journey</h2>
                    </div>

                    {isLoading ? (
                        <button className="auth-button animate-pulse">
                            <p>Signing You In...</p>
                        </button>
                    ) : auth.isAuthenticated ? (
                        <button className="auth-button" onClick={auth.signOut}>
                            <p>Log Out</p>
                        </button>
                    ) : (
                        <button className="auth-button" onClick={auth.signIn}>
                            <p>Log In</p>
                        </button>
                    )}
                </section>
            </div>
        </main>
    );
};
export default Auth
