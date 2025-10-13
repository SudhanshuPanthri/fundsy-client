"use client";
import { useState } from "react";
import { authAPI, LoginData } from "@/lib/api";
import Link from "next/link";
import { useRouter } from "next/navigation";
import userSession from "@/store/store";
import { jwtDecode } from "jwt-decode";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginData>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");


    try {
      const response = await authAPI.login(formData);

      userSession.getState().setTokens(response.accessToken, response.refreshToken);

      //i need to have a global state to store the user information
      //i have zustand ready now i need to store the data
      //okay so this is done
      //now i need to decode the jwt and store the data of user
      const accessToken = userSession.getState().accessToken;
      const claimKey = process.env.NEXT_PUBLIC_Claim;

      if (claimKey == undefined) {
        throw new Error("Claim was not defined the environment");
      }

      if (accessToken != null) {
        const decoded = jwtDecode<Record<string, any>>(accessToken);
        userSession.getState().setUser({ Email: decoded[claimKey] });
        router.push("/");
      }
      else {
        router.push("/login");
      }
    } catch (err: unknown) {
      setError("Login failed (Please check email or password before continuing)"); //this message could be better 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[92dvh]">
      <div className="h-full w-[50%] flex items-center justify-center flex-col gap-6 px-16">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold mb-8 uppercase tracking-wide text-center">
            Login
          </h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              />
            </div>

            {error && <div className="text-red-500 text-sm">{error}</div>}
            {success && <div className="text-green-500 text-sm">{success}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 disabled:opacity-50 text-base font-medium"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          <h3 className="mt-6 text-center">
            Do not have an account ?
            <Link
              href="/register"
              className="ml-2 hover:text-[#41A67E] font-medium"
            >
              Click here
            </Link>
          </h3>
        </div>
      </div>
      <div className="h-full w-[60%] flex items-center justify-center">
        <img src="/Login.gif" alt="Login GIF" className="w-[800px]" />
      </div>
    </div>
  );
}
