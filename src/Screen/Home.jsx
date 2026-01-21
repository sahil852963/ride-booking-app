import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setCurrentTrip } from "../store/AppSlice";

export const Home = ({setIsActiveScreen}) => {

    const dispatch = useDispatch()

    const savedLocations = useSelector((store) => store.app.savedLocations);
    const [currentTrip, setCurrentTrip2] = useState({
        pickup: "",
        drop: "",
    })

    const handleConfirmTrip = () => {
        if (currentTrip.pickup.trim().length === 0) return;
        if (currentTrip.drop.trim().length === 0) return;

        dispatch(setCurrentTrip(currentTrip));
        setIsActiveScreen("Rides");
    }
    return (
        <div className="home-container">
            <label htmlFor="pickup">PickUp</label>
            <input type="text" id="pickup" onChange={(e) => { setCurrentTrip2({ ...currentTrip, pickup: e.target.value }) }} />

            <label htmlFor="drop">Drop</label>
            <input type="text" id="drop" value={currentTrip.drop} onChange={(e) => { setCurrentTrip2({ ...currentTrip, drop: e.target.value }) }} />

            {savedLocations.map((address, index) => (
                <div
                    key={index}
                    className="saved-location"
                    onClick={() =>
                        setCurrentTrip2({ ...currentTrip, drop: address })
                    }
                >
                    {address}
                </div>
            ))}

            <button onClick={handleConfirmTrip} className="confirm-btn">Confirm Trip</button>
        </div>

    )
}