import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verify = async () => {
      try {
        const token = searchParams.get("token");

        if (!token) {
          setMessage("Invalid verification link");
          return;
        }

        const response = await axios.get(
          `http://localhost:3000/api/auth/verify-email`,
          {
            params: { token },
          }
        );

        setMessage(response.data.message);

      } catch (error) {
        setMessage(
          error.response?.data?.message || "Verification failed"
        );
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, [searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center">

      <div className="rounded-xl bg-white p-8 shadow-lg">

        <h1 className="text-2xl font-bold">
          Email Verification
        </h1>

        <p className="mt-4">
          {loading ? "Verifying your email..." : message}
        </p>

        {!loading && (
          <Link
            to="/auth/login"
            className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            Go to Login
          </Link>
        )}

      </div>

    </div>
  );
};

export default VerifyEmail;