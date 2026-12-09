function NewProductForm() {
    return (
        <main>
            <h2 className="px-10 pt-10 pb-5">Lägg till ny produkt</h2>

            <div className="mx-10 w-2/3">
                <form>
                    <div className="bg-respawn-dark-grey rounded-xl flex flex-col gap-3 p-5 shadow-lg">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="productName">Produktnamn</label>
                            <input type="text" id="productName" className="bg-respawn-black h-10 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="description">Beskrivning</label>
                            <input type="textarea" className="bg-respawn-black h-30 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="image">Bild-URL</label>
                            <input type="file" className="bg-respawn-black h-10 rounded-xl hover:cursor-pointer"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="collection">Kollektion</label>
                            <input type="text" className="bg-respawn-black h-10 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="sku">SKU</label>
                            <input type="text" className="bg-respawn-black h-10 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="price">Pris</label>
                            <input type="number" className="bg-respawn-black h-10 rounded-xl"></input>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label htmlFor="publishDate">Publiceringsdatum</label>
                            <input type="date" className="bg-respawn-black h-10 rounded-xl hover:cursor-pointer"></input>
                        </div>
                    </div>

                    <button type="submit" className="bg-respawn-pink text-respawn-dark-pink font-semibold rounded-xl p-3 my-5 shadow-xl">+ Lägg till produkt</button>
                </form>
            </div>
        </main>
    )
}

export default NewProductForm