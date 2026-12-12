import { PackageCheck } from 'lucide-react'

function AdminSidebar() {
    return (
        <aside className="bg-respawn-dark-grey min-w-fit w-1/5 min-h-100vh p-2 flex flex-col items-center">
            <div className="min-w-fit w-4/5 bg-respawn-pink mx-5 mt-10 rounded-xl flex self-center justify-center">
                <PackageCheck className="text-respawn-dark-pink self-center pl-2 w-8 h-8" />
                <h4 className="text-respawn-dark-pink px-3 py-2 font-semibold">Produkter</h4>
            </div>
        </aside>
    )
}

export default AdminSidebar