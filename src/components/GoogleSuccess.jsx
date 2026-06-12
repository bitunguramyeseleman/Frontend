import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function GoogleSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get("token");

    if (token) {
      localStorage.setItem("token", token);
      // Optional: fetch user data using the token
      // You can skip this and load user inside Dashboard if needed
      navigate("/dashboard", { replace: true });
    } else {
      navigate("/");
    }
  }, [params, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-white text-xl">Logging in with Google...</p>
    </div>
  );
}