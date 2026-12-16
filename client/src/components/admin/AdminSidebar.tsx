import { PackageCheck, LayoutGrid } from "lucide-react";
import { NavLink } from "react-router-dom";

function AdminSidebar() {
    return (
        <aside className="bg-respawn-dark-grey w-1/6 min-w-45 shrink-0 min-h-screen p-2 flex flex-col items-center">
            <NavLink
                to="/admin/products"
                className={({ isActive }) =>
                    `w-full mt-10 rounded-xl flex items-center gap-2 px-3 py-2 transition-colors
                    ${isActive
                        ? "bg-respawn-pink text-respawn-dark-pink"
                        : "hover:bg-respawn-pink hover:text-respawn-dark-pink text-white"
                    }`
                }
            >
                <PackageCheck className="w-5 h-5 shrink-0" />
                <span className="text-inherit font-medium text-sm">PRODUKTER</span>
            </NavLink>

            <NavLink
                to="/admin/collections"
                className={({ isActive }) =>
                    `w-full mt-2 rounded-xl flex items-center gap-2 px-3 py-2 transition-colors
                    ${isActive
                        ? "bg-respawn-pink text-respawn-dark-pink"
                        : "hover:bg-respawn-pink hover:text-respawn-dark-pink text-white"
                    }`
                }
            >
                <LayoutGrid className="w-5 h-5 shrink-0" />
                <span className="text-inherit font-medium text-sm">KOLLEKTIONER</span>
            </NavLink>
        </aside>
    )
}

export default AdminSidebar