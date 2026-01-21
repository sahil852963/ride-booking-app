import React from "react";
import { Home, User, MapPin } from "lucide-react";

const Navbar = ({ activeScreen, setIsActiveScreen }) => {
    const tabs = [
        { id: "Home", icon: <Home size={22} />, label: "Home" },
        { id: "Rides", icon: <MapPin size={22} />, label: "Rides" },
        { id: "Profile", icon: <User size={22} />, label: "Profile" },
    ];

    return (
        <div className="navbar-wrapper">
            <div className="navbar-container">
                <div className="navbar-tabs">
                    {tabs.map((tab) => {
                        const isActive = activeScreen === tab.id;

                        return (
                            <button
                                key={tab.id}
                                className={`nav-btn ${isActive ? "active" : ""}`}
                                onClick={() => setIsActiveScreen(tab.id)}
                            >
                                {isActive && <span className="active-glow"></span>}

                                <span className={`nav-icon ${isActive ? "icon-active" : ""}`}>
                                    {tab.icon}
                                </span>

                                <span className={`nav-label ${isActive ? "show" : ""}`}>
                                    {tab.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Navbar;
