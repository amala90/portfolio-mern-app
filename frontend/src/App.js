import React from "react";
import Navbar from "./components/navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EditProfile from "./components/profile/EditProfile";
import ProfileDetails from "./components/profile/ProfileDetails";
import ListProfiles from "./components/profile/ListProfiles";
import CreateProfile from "./components/profile/CreateProfile";
function App() {
  return (
    <div className="w-full h-auto">
      <Navbar />
      <div className="max-w-screen-xl mx-auto pt-7">

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<ListProfiles />} />
            <Route path="create" element={<CreateProfile />} />
            <Route path="edit/:id" element={<EditProfile />} />
            <Route path="view/:id" element={<ProfileDetails />} />
          </Routes>
        </BrowserRouter>

      </div>
    </div>
  );
}

export default App;
