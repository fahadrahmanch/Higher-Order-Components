const wrappedFunction=(OrginalComponent)=>{
    const newComponent=()=>{
    return (
        <>
        <OrginalComponent name='fahad'/>
        </>
    )
    }
    return newComponent
}
export default wrappedFunction