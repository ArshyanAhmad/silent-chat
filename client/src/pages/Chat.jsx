import { useState } from "react";

export const ChatBox = () => {
   const [token, setToken] = useState("");
   const [isLoading, setIsLoading] = useState(false);
   const [error, setError] = useState("");
   const [success, setSuccess] = useState("");
   const [user, setUser] = useState(null);

   const joinChat = async () => {
      if (!token.trim()) return;

      console.log("🚀 Joining chat with token:", token.trim());

      setIsLoading(true);
      setError("");
      setSuccess("");

      try {
         const response = await fetch(
            `http://localhost:5000/api/users/user/${token.trim()}`,
         );

         console.log("📡 Response status:", response.status);

         const data = await response.json();
         console.log("📦 Response data:", data);

         if (response.ok) {
            setSuccess("Successfully joined chat!");
            setUser(data);
            setToken("");
         } else {
            setError(data.message || "Invalid token");
         }
      } catch (err) {
         console.error("❌ Fetch error:", err);
         setError("Network error. Please try again.");
      } finally {
         setIsLoading(false);
      }
   };

   const handleKeyPress = (e) => {
      if (e.key === "Enter") {
         joinChat();
      }
   };

   const handleProfileClick = () => {
      console.log("👤 Profile clicked - token:", user?.uniqueId);
      // Navigate to your profile page here
      // window.location.href = `/profile/${user.uniqueId}`;
   };

   const handleLogout = () => {
      setUser(null);
      setSuccess("");
      setToken("");
      setError("");
      console.log("🚪 Logged out");
   };

   const goToSignup = () => {
      window.location.href = "/"; // or your signup route
   };

   return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4 relative">
         {/* Profile Icon - Top Right (Only shows when joined) */}
         {user && (
            <div className="absolute top-6 right-6 z-20">
               <button
                  onClick={handleProfileClick}
                  className="w-12 h-12 bg-white/10 hover:bg-white/20 border border-white/30 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 group cursor-pointer"
                  title="View Profile"
               >
                  <svg
                     className="w-6 h-6 text-white group-hover:scale-110 transition-transform"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                     />
                  </svg>
               </button>
            </div>
         )}

         <div className="w-full max-w-sm relative z-10">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff08_25%,transparent_25%),linear-gradient(-45deg,#ffffff08_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ffffff08_75%),linear-gradient(-45deg,transparent_75%,#ffffff08_75%)] bg-[size:20px_20px] opacity-20" />

            {/* Header */}
            <div className="text-center mb-10">
               <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  Join Chat
               </h1>
               <p className="text-gray-300 text-sm font-medium">
                  Enter token to start chatting
               </p>
            </div>

            {/* Form Card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl shadow-black/30">
               {/* Error Message */}
               {error && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300 text-sm">
                     {error}
                  </div>
               )}

               {/* Success Message */}
               {success && (
                  <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-300 text-sm">
                     {success}
                  </div>
               )}

               {/* Token Input */}
               <div className="space-y-2 mb-8">
                  <label className="block text-sm font-semibold text-white mb-3">
                     Chat Token
                  </label>
                  <div className="relative">
                     <input
                        type="text"
                        placeholder="A1B2C3D4E5F6"
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                        onKeyDown={handleKeyPress}
                        disabled={isLoading}
                        className="w-full h-14 px-5 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-gray-400 text-lg font-mono font-medium focus:outline-none focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all duration-300 text-left disabled:opacity-50"
                        autoFocus={!user}
                     />
                     <div className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                        {token.length}/12
                     </div>
                  </div>
               </div>

               {/* Join Button */}
               <button
                  onClick={joinChat}
                  disabled={!token.trim() || isLoading || !!user}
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
                           <span>Joining...</span>
                        </>
                     ) : (
                        <>
                           <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth={2}
                                 d="M12 4v16m8-8H4"
                              />
                           </svg>
                           <span>Join Chat</span>
                        </>
                     )}
                  </span>
                  {!isLoading && (
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 transform -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  )}
               </button>

               <button
                  onClick={goToSignup}
                  className="text-gray-400 mt-5 hover:text-white text-sm font-medium underline hover:no-underline transition-colors duration-200 flex items-center justify-center mx-auto"
               >
                  <svg
                     className="w-4 h-4 mr-1"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                     />
                  </svg>
                  Back to Signup
               </button>

               {/* Links Section - Shows only when user joined */}
               {user && (
                  <div className="mt-8 pt-6 border-t border-white/10 space-y-3 text-center">
                     {/* Logout Link */}
                     <button
                        onClick={handleLogout}
                        className="text-gray-400 hover:text-white text-sm font-medium underline hover:no-underline transition-colors duration-200 flex items-center justify-center mx-auto"
                     >
                        <svg
                           className="w-4 h-4 mr-1"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                           />
                        </svg>
                        Logout
                     </button>

                     {/* Back to Signup Link */}
                  </div>
               )}

               {/* Status indicator */}
               {token.trim() && !isLoading && !success && !error && !user && (
                  <div className="mt-6 flex items-center justify-center text-xs text-green-400">
                     <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                     Ready to join
                  </div>
               )}
            </div>
         </div>

         {/* Floating elements */}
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
