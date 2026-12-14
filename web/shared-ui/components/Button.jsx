
function Button({ children, onClick, type = "button", variant = "primary" }) {
    const styles =
        variant === "primary"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-800";

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${styles} px-5 py-2 rounded-lg font-medium`}
        >
            {children}
        </button>
    );
}

export default Button;
