import wrappedFunction from "./Text"
const Hoc2=(props)=>{
    return(
        <>
        <h1>hello</h1>
        <h1>{props.name}</h1>
        </>
    )
}
const HighOrderComponent=wrappedFunction(Hoc2)
export default HighOrderComponent