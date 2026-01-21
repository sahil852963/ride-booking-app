import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setUserData } from "../store/AppSlice";

export const EditProfile = () => {

    const[isEditing, setIsEditing] = useState(false);

    const dispatch = useDispatch();

    const {email, name,  phoneNumber} = useSelector((store) => store.app.userData);

    const [currentData, setCurrentData] = useState({
        name: name,
        email: email,
        phoneNumber: phoneNumber
    })

    const handleUserDetailUpdate = () => {

        if(currentData.name.trim().length === 0) return;
        if(currentData.email.trim().length === 0) return;
        if(currentData.phoneNumber.trim().length === 0) return;
        
        dispatch(setUserData(currentData));
        setIsEditing(false);
    }
    
    return(
        <div className="profile-container">
            <div className="profile-header">
                <h2 className="profile-title">Profile</h2>
                <button 
                    className="edit-btn"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    {isEditing ? "Cancel" : "Edit"}
                </button>
            </div>
            
            <div className="profile-summary">
                <div className="avatar-placeholder">
                    {name ? name.charAt(0).toUpperCase() : "U"}
                </div>
                <div className="profile-info">
                    <h3 className="profile-name">{name || "User Name"}</h3>
                    <p className="profile-stats">47 Rides • 4.5 Rating</p>
                </div>
            </div>

            <div className="profile-content">
                {!isEditing ? (
                    <div className="read-only-fields">
                        <div className="field-group">
                            <label>Email</label>
                            <div className="field-value">{email || "No email provided"}</div>
                        </div>
                        <div className="field-group">
                            <label>Phone Number</label>
                            <div className="field-value">{phoneNumber || "No phone number"}</div>
                        </div>
                    </div>
                ) : (
                    <div className="edit-form">
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input 
                                id="name"
                                type="text" 
                                value={currentData.name || ""} 
                                onChange={(e) => setCurrentData({...currentData, name: e.target.value})} 
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input 
                                id="email"
                                type="email" 
                                value={currentData.email || ""} 
                                onChange={(e) => setCurrentData({...currentData, email: e.target.value})} 
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phoneNumber">Phone Number</label>
                            <input 
                                id="phoneNumber"
                                type="text" 
                                value={currentData.phoneNumber || ""} 
                                onChange={(e) => setCurrentData({...currentData, phoneNumber: e.target.value})} 
                            />
                        </div>
                        <button className="save-btn" onClick={handleUserDetailUpdate}>Update Details</button>
                    </div>
                )}
            </div>
        </div>
    )
}