const Button = ({disabled,children}) =>{
    return (
        <button
        disabled = {disabled}
       className={`h-12 mt-10 ml-10  px-6 py-3 rounded-2xl text-lg text-white font-semibold transition-colors ${
        disabled
          ? "bg-gray-700 cursor-not-allowed"
          : "bg-green-500 hover:bg-green-600"
      }`}
        >
            {children}
        </button>
    )
}
export default Button;