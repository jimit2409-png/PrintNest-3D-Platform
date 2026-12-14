
function Header() {
    return (
        <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-blue-600">
                    PrintNest
                </h1>

                <nav className="flex gap-6 text-gray-700">
                    <a href="/">Home</a>
                    <a href="/products">Products</a>
                    <a href="/custom-requests">Custom Orders</a>
                    <a href="/contact">Contact</a>
                </nav>

                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
                    Login
                </button>
            </div>
        </header>
    );
}

export default Header;