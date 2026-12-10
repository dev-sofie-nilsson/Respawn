import { useState } from "react";
import type { FormEvent } from "react";
import type { NewProduct } from "../../types/product";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function NewProductForm() {
    const [publish_date, setPublishDate] = useState<Date | null>(null);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const product: NewProduct = {
            name: String(formData.get("name") ?? ""),
            description: String(formData.get("description") ?? ""),
            imageURL: String(formData.get("imageURL") ?? ""),
            collection_id: Number(formData.get("collection_id")),
            sku: String(formData.get("sku") ?? ""),
            price: Number(formData.get("price")),
            publish_date: String(formData.get("publish_date") ?? "").replaceAll("/", "-"),
        };

        console.log(product);

        event.currentTarget.reset();
        setPublishDate(null);
    }

    return (
        <main>
            <h2 className="px-10 pt-10 pb-5">Lägg till ny produkt</h2>

            <div className="mx-10 w-2/3">
                <form onSubmit={handleSubmit}>
                    <div className="bg-respawn-dark-grey rounded-xl flex flex-col gap-3 p-5 shadow-lg">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name">Produktnamn</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className="bg-respawn-black h-10 p-3 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="description">Beskrivning</label>
                            <textarea
                                id="description"
                                name="description"
                                required
                                className="bg-respawn-black field-sizing-content resize-none min-h-25 p-3 rounded-xl"></textarea>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="imageURL">Bild-URL</label>
                            <input
                                type="text"
                                id="imageURL"
                                name="imageURL"
                                required
                                placeholder="Ange bildens sökväg..."
                                className="bg-respawn-black h-10 p-3 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="collection_id">Kollektion</label>
                            <select
                                id="collection_id"
                                name="collection_id"
                                defaultValue=""
                                required
                                className="bg-respawn-black h-12 p-3 rounded-xl cursor-pointer">

                                <option value="" disabled></option>
                                <option value="1">Nocturne</option>
                                <option value="2">Vice City Exclusive</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="sku">SKU</label>
                            <div className="flex flex-col gap-1">
                                <input
                                    type="text"
                                    id="sku"
                                    name="sku"
                                    placeholder="ABC123"
                                    required pattern="[A-Z]{3}[0-9]{3}"
                                    className="bg-respawn-black h-10 p-3 rounded-xl"></input>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="price">Pris</label>
                            <input
                                type="number"
                                id="price"
                                name="price"
                                required min={1} step={1}
                                className="bg-respawn-black h-10 p-3 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="publish_date">Publiceringsdatum</label>
                            <DatePicker
                                id="publish_date"
                                name="publish_date"
                                required
                                selected={publish_date}
                                onChange={(date: Date | null) => setPublishDate(date)}
                                dateFormat="yyyy/MM/dd"
                                placeholderText="åååå/mm/dd"
                                wrapperClassName="w-full"
                                className="bg-respawn-black h-10 w-full rounded-xl pl-3 pr-10 cursor-pointer"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="bg-respawn-pink text-respawn-dark-pink font-semibold rounded-xl p-3 my-5 shadow-xl">+ Lägg till produkt</button>
                </form>
            </div>
        </main>
    )
}

export default NewProductForm