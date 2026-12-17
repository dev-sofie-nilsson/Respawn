import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import BasketProductCard from "../components/products/BasketProductCard"

function BasketPage() {
    return (
        <main className="px-4 py-6 md:px-8">
            <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs tracking-widest text-respawn-pink"
            >
                <ArrowLeft size={14} />
                TILLBAKA TILL STARTSIDAN
            </Link>

            <section className="mt-4 flex flex-col items-center">
                <h2 className="mb-4">Din varukorg</h2>

                <BasketProductCard />
            </section>
        </main>
    )
}

export default BasketPage