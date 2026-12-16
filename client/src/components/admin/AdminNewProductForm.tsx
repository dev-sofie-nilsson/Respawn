import { useState, useEffect, type SubmitEvent } from "react";
import DatePicker from "react-datepicker";
import { useNavigate } from "react-router-dom";
import "react-datepicker/dist/react-datepicker.css";
import type { Collection } from "../../types/collection";
import type { NewProduct } from "../../types/product";

function NewProductForm() {
    const navigate = useNavigate();
    const [publishDate, setPublishDate] = useState<Date | null>(null);
    const [collections, setCollections] = useState<Collection[]>([]);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        async function fetchCollections() {
            try {
                const response = await fetch(
                    "http://localhost:3000/api/collections"
                );
                if (!response.ok) {
                    throw new Error("Det gick inte att hämta kollektionerna.");
                }

                const data: Collection[] = await response.json();

                setCollections(data);
            } catch (error) {
                console.error(error);
            }
        }

        fetchCollections();
    }, []);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        setSuccessMessage("");
        setErrorMessage("");

        const form = event.currentTarget;
        const formData = new FormData(form);

        const product: NewProduct = {
            name: String(formData.get("name") ?? ""),
            description: String(formData.get("description") ?? ""),
            imageURL: String(formData.get("imageURL") ?? ""),
            collection_id: Number(formData.get("collection_id")),
            sku: String(formData.get("sku") ?? ""),
            price: Number(formData.get("price")),
            publish_date: String(formData.get("publish_date") ?? "").replaceAll("/", "-"),
        };

        try {
            const response = await fetch("http://localhost:3000/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message);
            }

            setSuccessMessage("Produkten har sparats! Du omdirigeras...");
            setTimeout(() => {
                navigate("/admin/products");
            }, 1500);

        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Något gick fel."
            );
        }
    }

    return (
        <main>
            <h2 className="px-10 pt-10 pb-5">Lägg till ny produkt</h2>

            <div className="mx-10 w-2/3">
                <form onSubmit={handleSubmit}>
                    <div className="bg-respawn-dark-grey rounded-xl flex flex-col gap-5 p-5 shadow-lg">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name">Produktnamn</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className="bg-respawn-black h-10 p-3 rounded-xl" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="description">Beskrivning</label>
                            <textarea
                                id="description"
                                name="description"
                                required
                                className="bg-respawn-black field-sizing-content resize-none min-h-25 p-3 rounded-xl" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="imageURL">Bild-URL</label>
                            <input
                                type="text"
                                id="imageURL"
                                name="imageURL"
                                required
                                placeholder="Ange bildens sökväg..."
                                className="bg-respawn-black h-10 p-3 rounded-xl" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="collection_id">Kollektion</label>
                            <select
                                id="collection_id"
                                name="collection_id"
                                defaultValue=""
                                required
                                className="bg-respawn-black h-12 p-3 rounded-xl cursor-pointer">

                                <option value="" disabled></option>

                                {collections.map((collection) => (
                                    <option key={collection.id} value={collection.id}>{collection.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="sku">SKU</label>
                            <input
                                type="text"
                                id="sku"
                                name="sku"
                                placeholder="ABC123"
                                required pattern="[A-Z]{3}[0-9]{3}"
                                className="bg-respawn-black h-10 p-3 rounded-xl" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="price">Pris</label>
                            <input
                                type="number"
                                id="price"
                                name="price"
                                required min={1} step={1}
                                className="bg-respawn-black h-10 p-3 rounded-xl" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="publish_date">Publiceringsdatum</label>
                            <DatePicker
                                id="publish_date"
                                name="publish_date"
                                required
                                selected={publishDate}
                                onChange={setPublishDate}
                                dateFormat="yyyy/MM/dd"
                                autoComplete="off"
                                placeholderText="åååå/mm/dd"
                                wrapperClassName="w-full"
                                className="bg-respawn-black h-10 w-full rounded-xl pl-3 pr-10 cursor-pointer"
                            />
                        </div>
                    </div>

                    {successMessage && (
                        <p className="text-green-400 pt-3">{successMessage}</p>
                    )}

                    {errorMessage && (
                        <p className="text-red-400 pt-3">{errorMessage}</p>
                    )}

                    <button
                        type="submit"
                        className="bg-respawn-pink text-respawn-dark-pink font-semibold rounded-xl p-3 my-5 shadow-xl">+ Lägg till produkt</button>
                </form>
            </div>
        </main>
    )
}

export default NewProductForm