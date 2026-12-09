import AdminHeader from '../../components/admin/AdminHeader'
import AdminSidebar from '../../components/admin/AdminSidebar'
import AdminNewProductForm from '../../components/admin/AdminNewProductForm'

function NewProduct() {
    return (
        <div className="flex min-h-screen flex-col">
            <AdminHeader />
            <div className="flex flex-1">
                <AdminSidebar />

                <div className="flex-1">
                    <AdminNewProductForm />
                </div>
            </div>
        </div>
    )
}

export default NewProduct