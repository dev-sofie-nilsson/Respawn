function AdminHeader() {
    return (
        <header className="flex items-center shadow-lg">
            <div className="w-1/6 min-w-45 shrink-0 flex justify-center">
                <img
                    src="/respawn-logo.svg"
                    alt="Logo"
                    className="block w-full max-w-50 h-auto p-5"
                />
            </div>

            <h1 className="flex-1 min-w-0 text-left m-5 py-5">
                Administration
            </h1>
        </header>
    )
}

export default AdminHeader