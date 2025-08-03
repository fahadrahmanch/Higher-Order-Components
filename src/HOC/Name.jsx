import React from "react";
const withName=(OrginalComponent)=>{
    const newComponent=(props)=>{
       
        return <OrginalComponent {...props}name='Hello fahad'/>
    }
    return newComponent

}

export default withName