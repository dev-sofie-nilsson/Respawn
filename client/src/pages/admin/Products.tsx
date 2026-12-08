import AdminHeader from '../../components/admin/AdminHeader'
import AdminSidebar from '../../components/admin/AdminSidebar'

function Products() {
    return (
        <div className="flex min-h-screen flex-col">
            <AdminHeader />
            <div className="flex flex-1">
                <AdminSidebar />

                <main className="flex-1">
                    <h2 className="p-10">Produkter</h2>
                </main>
            </div>
        </div>
    )
}

export default Products