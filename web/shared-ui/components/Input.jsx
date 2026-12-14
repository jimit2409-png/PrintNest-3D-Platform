
function Input({ label, type = "text", placeholder, value, onChange }) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-gray-700 font-medium">
                {label}
            </label>

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
            />
        </div>
    );
}

export default Input;
