import { Routes, Route } from "react-router-dom";
import { Signup } from "./pages/Signup.jsx";
// import {Dashboard} from "./pages/Dashboard";
// import {Connect} from "./pages/Connect";
// import {Chat} from "./pages/Chat";

import { ChatBox } from "./pages/Chat.jsx";

function App() {
   return (
      <Routes>
         <Route path="/" element={<Signup />} />
         {/* <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/connect" element={<Connect />} /> */}
         <Route path="/chat" element={<ChatBox />} />
      </Routes>
   );
}

export default App;
