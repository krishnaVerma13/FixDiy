import React from "react";
import img from "../../assets/Work_in_progress/WIP.png";

function WorkInProgress(props) {
    return (
        <div className="w-full h-screen flex flex-col justify-center items-center">
            <img src={img} className="w-2/5 "/>
            <p className="text-4xl font-semibold">{props.pageName} Page In Progress !!</p>
        </div>
    )
}

export default WorkInProgress;