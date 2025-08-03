import React from "react";
import withName from "./Name";
export const HOC=(props)=>{
    return (
        <>
        <h1>High order component</h1>
        <h1>{props.age}{props.name}{props.place}</h1>
        </>
    )
}

const EnhancedComponent=withName(HOC)
export default EnhancedComponent