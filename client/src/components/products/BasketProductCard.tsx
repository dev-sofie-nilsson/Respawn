import { SquareDashedPlus, Trash2 } from "lucide-react"

function BasketProductCard() {
    return (
        <div className="rounded-xl bg-respawn-dark-grey p-3 drop-shadow-lg w-full">
            <div className="flex gap-5">
                <SquareDashedPlus size={200} className="w-1/3 h-full border"/>
                <div className="flex flex-col w-2/3">
                    <div className="flex justify-between">
                        <p className="text-respawn-pink">KOLLEKTION</p>
                        <Trash2 />
                    </div>
                    <div className="flex flex-col mt-3">
                        <h3>Produkt</h3>
                        <p className="text-white/75">STYCKPRIS 100 SEK</p>
                    </div>
                </div>
            </div>
            <div className="flex justify-between mt-3">
                <p>- 2 +</p>
                <h3 className="text-2xl">200 SEK</h3>
            </div>
        </div>
    )
}

export default BasketProductCard