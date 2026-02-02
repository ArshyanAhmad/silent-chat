import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
   const [name, setName] = useState("");
   const [isLoading, setIsLoading] = useState(false);
   const [error, setError] = useState("");
   const navigate = useNavigate();
   const [success, setSuccess] = useState("");

   const createAccount = async () => {
      if (!name.trim()) return;

      console.log("🚀 Sending request with name:", name.trim()); // DEBUG

      setIsLoading(true);
      setError("");
      setSuccess("");

      try {
         const response = await fetch(
            "http://localhost:5000/api/users/signup",
            {
               method: "POST",
               headers: {
                  "Content-Type": "application/json",
                  // Add this for CORS debugging
               },
               body: JSON.stringify({ name: name.trim() }),
            },
         );

         console.log("📡 Response status:", response.status); // DEBUG
         console.log("📡 Response ok:", response.ok); // DEBUG

         const data = await response.json();
         console.log("📦 Response data:", data); // DEBUG

         if (response.ok) {
            setSuccess(data.message);
            navigate("/chat");
            setName("");
         } else {
            setError(data.message || "Registration failed");
         }
      } catch (err) {
         console.error("❌ Fetch error:", err); // DEBUG
         setError("Network error. Please try again.");
      } finally {
         setIsLoading(false);
      }
   };

   const handleKeyPress = (e) => {
      if (e.key === "Enter") {
         createAccount();
      }
   };

   // Rest of your JSX stays EXACTLY the same...
   return (
      <div className="min-h-screen bg-purple-800/80 flex items-center justify-center p-4">
         {/* Your exact same JSX - no changes */}
         <div className="w-full max-w-sm relative z-10">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff08_25%,transparent_25%),linear-gradient(-45deg,#ffffff08_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ffffff08_75%),linear-gradient(-45deg,transparent_75%,#ffffff08_75%)] bg-[size:20px_20px] opacity-20" />
            <div className="text-center mb-10">
               <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  Create Account
               </h1>
               <p className="text-gray-300 text-sm font-medium">
                  Enter your name to get started
               </p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl shadow-black/30">
               {error && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300 text-sm">
                     {error}
                  </div>
               )}
               {success && (
                  <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-300 text-sm">
                     {success}
                  </div>
               )}
               <div className="space-y-2 mb-8">
                  <label className="block text-md font-semibold text-white mb-3">
                     Username
                  </label>
                  <div className="relative">
                     <input
                        type="text"
                        placeholder="@yourname"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onKeyDown={handleKeyPress}
                        disabled={isLoading}
                        className="w-full h-14 px-5 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-gray-400 text-lg font-medium focus:outline-none focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all duration-300 text-left disabled:opacity-50"
                        autoFocus
                     />
                     <div className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                        {name.length || "0"}
                     </div>
                  </div>
               </div>
               <button
                  onClick={createAccount}
                  disabled={!name.trim() || isLoading}
                  className="w-full h-14 bg-white text-black font-bold text-lg rounded-2xl shadow-xl shadow-white/20 hover:shadow-2xl hover:shadow-white/30 active:scale-[0.98] transition-all duration-200 disabled:bg-gray-700 disabled:text-gray-400 disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center group relative overflow-hidden"
               >
                  <span className="relative z-10 flex items-center space-x-2">
                     {isLoading ? (
                        <>
                           <svg
                              className="w-5 h-5 animate-spin"
                              fill="none"
                              viewBox="0 0 24 24"
                           >
                              <circle
                                 className="opacity-25"
                                 cx="12"
                                 cy="12"
                                 r="10"
                                 stroke="currentColor"
                                 strokeWidth="4"
                              />
                              <path
                                 className="opacity-75"
                                 fill="currentColor"
                                 d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              />
                           </svg>
                           <span>Creating...</span>
                        </>
                     ) : (
                        <>
                           <span>Create Account</span>
                           <svg
                              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth={2}
                                 d="M17 8l4 4m0 0l-4 4m4-4H3"
                              />
                           </svg>
                        </>
                     )}
                  </span>
                  {!isLoading && (
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 transform -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  )}
               </button>
               {name.trim() && !isLoading && !success && !error && (
                  <div className="mt-6 flex items-center justify-center text-xs text-green-400">
                     <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                     Ready to create
                  </div>
               )}
            </div>
         </div>
         <div
            className="absolute top-20 left-10 w-20 h-20 bg-white/5 rounded-full blur-xl animate-pulse"
            style={{ animationDelay: "0s" }}
         />
         <div
            className="absolute bottom-32 right-20 w-32 h-32 bg-white/3 rounded-full blur-2xl animate-pulse"
            style={{ animationDelay: "2s" }}
         />
      </div>
   );
};
