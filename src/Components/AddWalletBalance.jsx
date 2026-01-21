import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
// import { addToBalance } from "../store/AppSlice"; // Assumed action

export const AddWalletBalance = () => {
    // This is a placeholder. You should connect this to your Redux store.
    const balance = 540.50; 
    const dispatch = useDispatch();
    const [amount, setAmount] = useState("");

    const handleAddBalance = () => {
        const newBalance = parseFloat(amount);
        if (!isNaN(newBalance) && newBalance > 0) {
            // In a real app, dispatch an action to update the balance via an API call.
            // dispatch(addToBalance(newBalance));
            console.log(`Adding ${newBalance} to wallet.`);
            setAmount("");
        }
    };

    const handlePresetAmount = (preset) => {
        // In a real app, dispatch an action to update the balance via an API call.
        // dispatch(addToBalance(preset));
        console.log(`Adding ${preset} to wallet.`);
    };

    return (
        <div className="wallet-container">
            <div className="wallet-header">
                <h2 className="wallet-title">Wallet</h2>
            </div>
            <div className="current-balance">
                <label>Current Balance</label>
                <div className="balance-amount">₹{balance.toFixed(2)}</div>
            </div>
            <div className="add-balance-form">
                <div className="form-group">
                    <label htmlFor="amount">Add Money</label>
                    <div className="amount-input-wrapper">
                        <span>₹</span>
                        <input
                            id="amount"
                            type="number"
                            placeholder="Enter amount"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>
                </div>
                <div className="preset-amounts">
                    <button onClick={() => handlePresetAmount(100)}>+ ₹100</button>
                    <button onClick={() => handlePresetAmount(200)}>+ ₹200</button>
                    <button onClick={() => handlePresetAmount(500)}>+ ₹500</button>
                </div>
                <button className="save-btn" onClick={handleAddBalance} disabled={!amount}>
                    Add Money
                </button>
            </div>
        </div>
    );
};