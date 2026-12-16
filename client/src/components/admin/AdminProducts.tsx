import { useState, useEffect } from "react";
import type { Product } from "../../types/product";
import { Trash } from "lucide-react";

function AdminProducts() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch("http://localhost:3000/api/products")
            .then(response => response.json())
            .then(data => setProducts(data))
            .catch(error => console.error(error));
    }, []);

    const deleteProduct = async (id: number) => {
        if (!window.confirm("Vill du verkligen radera produkten?")) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:3000/api/products/${id}`,
                { method: "DELETE" }
            );

            if (!response.ok) {
                throw new Error("Produkten gick inte att radera.");
            }

            setProducts(previousProducts =>
                previousProducts.filter(product => product.id !== id)
            );

        } catch (error) {
            console.error(error);
            alert("Produkten kunde inte raderas.");
        }
    };

    return (
        <main>
            <div className="flex justify-between">
                <h2 className="px-10 pt-10 pb-5">Produkter</h2>
                <a href="/admin/products/new"
                    className="mx-10 mt-10 mb-5 bg-respawn-pink text-respawn-dark-pink font-semibold rounded-xl flex self-center p-3">+ Ny produkt</a>
            </div>

            <div className="mx-10 mt-5">
                <table className="w-full bg-respawn-dark-grey text-left rounded-xl drop-shadow-lg">
                    <thead>
                        <tr>
                            <th className="text-xs text-respawn-pink font-normal p-4">NAMN</th>
                            <th className="text-xs text-respawn-pink font-normal p-4">PRIS</th>
                            <th className="text-xs text-respawn-pink font-normal p-4">SKU</th>
                            <th className="p-4"></th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map(product => (
                            <tr key={product.id} className="odd:bg-respawn-black/20">
                                <td className="p-4">{product.name}</td>
                                <td className="p-4">{product.price}</td>
                                <td className="p-4">{product.sku}</td>
                                <td className="p-4">
                                    <button type="button" className="cursor-pointer" aria-label={`Radera produkt`} onClick={() => deleteProduct(product.id)}>
                                        <Trash size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </main>
    )
}

export default AdminProducts