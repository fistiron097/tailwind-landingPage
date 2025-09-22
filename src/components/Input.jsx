const Input = ({
    // propertes we have to apply
    onChange,
    onClick,
    type='text',
    placeholder,
}) =>{
    return(
        <input
        type = {type}
        placeholder= {placeholder}
        onChange= {onChange}
        className="h-15 w-100  rounded-xl"
        >
        </input>
    )
}
export default Input;