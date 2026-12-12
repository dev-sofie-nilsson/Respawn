import AdminHeader from '../../components/admin/AdminHeader'
import AdminSidebar from '../../components/admin/AdminSidebar'
import AdminProducts from '../../components/admin/AdminProducts'

function Products() {
    return (
        <div className="flex min-h-screen flex-col">
            <AdminHeader />
            <div className="flex flex-1">
                <AdminSidebar />

                <div className="flex-1">
                    <AdminProducts />
                </div>
            </div>
        </div>
    )
}

export default Products