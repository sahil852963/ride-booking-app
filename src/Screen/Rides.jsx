import React, { useState } from "react";
import { useSelector } from "react-redux";

const rideOptions = ["Bike", "Auto", "Car", "Bus"];

export const Rides = () => {
    const currentTrip = useSelector((store) => store.app.currentTrip);
    const [selectedRide, setSelectedRide] = useState(null);

    return (
        <div className="map-container">
            {/* Floating Trip Info */}
            <div className="trip-card">
                <p><strong>Pickup:</strong> {currentTrip.pickup}</p>
                <p><strong>Drop:</strong> {currentTrip.drop}</p>
            </div>

            {/* Ride Options */}
            {!selectedRide ? (
                <div className="rides-card">
                    {rideOptions.map((option, index) => {
                        const price = Math.floor(Math.random() * 90 * (index + 1));
                        return (
                            <div
                                key={index}
                                className="ride-option"
                                onClick={() => setSelectedRide({ option, price })}
                            >
                                <span>{option}</span>
                                <span>₹ {price}</span>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="driver-card">
                    <h3>🚕 {selectedRide.option} Confirmed</h3>
                    <p>Fare: ₹ {selectedRide.price}</p>
                    <p className="pulse">Driver is coming...</p>
                </div>
            )}
        </div>
    );
};
