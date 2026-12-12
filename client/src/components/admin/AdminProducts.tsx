function AdminProducts() {
    return (
        <main>
            <div className="flex justify-between">
                <h2 className="px-10 pt-10 pb-5">Produkter</h2>
                <a href="/admin/products/new"
                className="mx-10 mt-10 mb-5 bg-respawn-pink text-respawn-dark-pink font-semibold rounded-xl flex self-center p-3">+ Ny produkt</a>
            </div>
        </main>
    )
}

export default AdminProducts