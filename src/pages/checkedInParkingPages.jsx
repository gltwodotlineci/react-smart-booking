import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import CheckedInParkings from "../components/CheckedInParkings";


function CheckedInParkingPages() {
    return(
        <div className="page-container">
            <CheckedInParkings />
        </div>
    )
    
}

export default CheckedInParkingPages;
