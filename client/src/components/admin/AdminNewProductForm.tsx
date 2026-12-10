import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function NewProductForm() {
    const [publishDate, setPublishDate] = useState<Date | null>(null);

    return (
        <main>
            <h2 className="px-10 pt-10 pb-5">Lägg till ny produkt</h2>

            <div className="mx-10 w-2/3">
                <form>
                    <div className="bg-respawn-dark-grey rounded-xl flex flex-col gap-3 p-5 shadow-lg">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="productName">Produktnamn</label>
                            <input
                                type="text"
                                id="productName"
                                name="productName"
                                className="bg-respawn-black h-10 p-3 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="description">Beskrivning</label>
                            <textarea
                                id="description"
                                name="description"
                                className="bg-respawn-black field-sizing-content resize-none min-h-25 p-3 rounded-xl"></textarea>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="image">Bild-URL</label>
                            <input
                                type="text"
                                id="image"
                                name="image"
                                placeholder="Ange bildens sökväg..."
                                className="bg-respawn-black h-10 p-3 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="collection">Kollektion</label>
                            <input
                                type="text"
                                id="collection"
                                name="collection"
                                className="bg-respawn-black h-10 p-3 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="sku">SKU</label>
                            <div className="flex flex-col gap-1">
                                <input
                                    type="text"
                                    id="sku"
                                    name="sku"
                                    placeholder="ABC123"
                                    className="bg-respawn-black h-10 p-3 rounded-xl"></input>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="price">Pris</label>
                            <input
                                type="number"
                                id="price"
                                name="price"
                                className="bg-respawn-black h-10 p-3 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="publishDate">Publiceringsdatum</label>
                            <DatePicker
                                id="publishDate"
                                name="publishDate"
                                selected={publishDate}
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