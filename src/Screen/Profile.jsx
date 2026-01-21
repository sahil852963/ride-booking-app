import React from "react";
import { EditProfile } from "../Components/EditProfile.jsx";
import { AddWalletBalance } from "../Components/AddWalletBalance.jsx";

export const Profile = () => {
    return(
        <>
        <EditProfile />
        <AddWalletBalance />
        </>
    )
}