import React, { useState } from "react";
import { Profile } from "./Screen/Profile";
import { Home } from "./Screen/Home";
import { Rides } from "./Screen/Rides";
import Navbar from "./Components/Navbar";

const App = () => {
  const [isActiveScreen, setIsActiveScreen] = useState("Home");

  return (
    <div className="app-root">
      <main className="main-content">
        {isActiveScreen === "Home" && <Home setIsActiveScreen={setIsActiveScreen} />}
        {isActiveScreen === "Profile" && <Profile setIsActiveScreen={setIsActiveScreen} />}
        {isActiveScreen === "Rides" && <Rides setIsActiveScreen={setIsActiveScreen} />}
      </main>

      <Navbar
        activeScreen={isActiveScreen}
        setIsActiveScreen={setIsActiveScreen}
      />
    </div>
  );
};

export default App;
