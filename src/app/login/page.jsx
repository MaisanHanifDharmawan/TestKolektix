"use client";

import { useState } from "react";
import { Eye, EyeOff, LogIn, Mail, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("https://api.kolektix.cloud/api/login-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // ✅ Simpan token ke localStorage atau cookie
      localStorage.setItem("token", data.token);

      // ✅ Redirect ke dashboard
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // return (
  //   <div className="min-h-screen flex">
  //     {/* Left side - Image */}
  //     <div className="hidden md:flex w-1/2 items-center justify-center overflow-hidden">
  //       <img src="/asset/background.jpg" alt="Login illustration" className="w-[70%] h-[70%] md:w-[60%] md:h-[85%] object-cover rounded-xl scale-110" />
  //     </div>

  //     {/* Right side - Form */}
  //     <div className="flex w-full md:w-1/2 items-center justify-center p-10">
  //       <div className="w-full max-w-md space-y-6">
  //         <div>
  //           <h2 className="text-2xl font-semibold text-gray-900">Welcome back!</h2>
  //           <p className="text-sm text-gray-500 mt-1">Sign in to access your dashboard, settings and projects.</p>
  //         </div>

  //         <form onSubmit={handleSubmit} className="space-y-4">
  //           {/* Email */}
  //           <div>
  //             <label className="text-sm font-medium text-gray-700">Email</label>
  //             <div className="relative mt-1">
  //               <input
  //                 type="email"
  //                 value={email}
  //                 onChange={(e) => setEmail(e.target.value)}
  //                 className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
  //                 placeholder="you@example.com"
  //                 required
  //               />
  //               <Mail className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
  //             </div>
  //           </div>

  //           {/* Password */}
  //           <div>
  //             <label className="text-sm font-medium text-gray-700">Password</label>
  //             <div className="relative mt-1">
  //               <input
  //                 type={showPassword ? "text" : "password"}
  //                 value={password}
  //                 onChange={(e) => setPassword(e.target.value)}
  //                 className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
  //                 placeholder="••••••••"
  //                 required
  //               />
  //               <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600">
  //                 {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
  //               </button>
  //             </div>
  //           </div>

  //           {/* Error Message */}
  //           {error && <p className="text-red-500 text-sm">{error}</p>}

  //           {/* Checkbox + Forgot password */}
  //           <div className="flex items-center justify-between text-sm">
  //             <label className="flex items-center gap-2">
  //               <input type="checkbox" className="rounded border-gray-300" />
  //               <span>Keep me signed in</span>
  //             </label>
  //             <a href="#" className="text-indigo-600 hover:underline">
  //               Forgot password?
  //             </a>
  //           </div>

  //           {/* Sign In Button */}
  //           <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition">
  //             {loading ? (
  //               "Signing in..."
  //             ) : (
  //               <>
  //                 <LogIn className="w-4 h-4" /> Sign In
  //               </>
  //             )}
  //           </button>
  //           <button type="button" className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-md hover:bg-gray-50 transition">
  //             <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
  //             Sign in with Google
  //           </button>

  //           {/* Footer */}
  //           <p className="text-center text-sm text-gray-600">
  //             Don’t have an account?{" "}
  //             <a href="#" className="text-indigo-600 hover:underline">
  //               Sign Up
  //             </a>
  //           </p>
  //         </form>
  //       </div>
  //     </div>
  //   </div>
  // );
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left side - Image */}
      <div className="hidden md:flex w-1/2 items-center justify-center overflow-hidden">
        <img src="/asset/background.jpg" alt="Login illustration" className="w-[70%] h-[70%] md:w-[60%] md:h-[85%] object-cover rounded-xl scale-110" />
      </div>

      {/* Right side - Form */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8 md:p-10">
        <div className="w-full max-w-md space-y-6">
          {/* === Logo (Hanya muncul di mobile) === */}
          <div className="flex justify-center mb-4 md:hidden">
            <img src="/logo.svg" alt="Kolektix Creator Logo" className="h-20 w-auto" />
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 text-center md:text-left">Welcome back!</h2>
            <p className="text-sm text-gray-500 mt-1 text-center md:text-left">Sign in to access your dashboard, settings and projects.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <div className="relative mt-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="you@example.com"
                  required
                />
                <Mail className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700">Password</label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="••••••••"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && <p className="text-red-500 text-sm">{error}</p>}

            {/* Checkbox + Forgot password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-gray-300" />
                <span>Keep me signed in</span>
              </label>
              <a href="#" className="text-indigo-600 hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Sign In Button */}
            <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition">
              {loading ? (
                "Signing in..."
              ) : (
                <>
                  <LogIn className="w-4 h-4" /> Sign In
                </>
              )}
            </button>

            {/* Google Sign In */}
            <button type="button" className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-md hover:bg-gray-50 transition">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
              Sign in with Google
            </button>

            {/* Footer */}
            <p className="text-center text-sm text-gray-600">
              Don’t have an account?{" "}
              <a href="#" className="text-indigo-600 hover:underline">
                Sign Up
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
