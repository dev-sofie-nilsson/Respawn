import { SquareDashedPlus, Trash2 } from "lucide-react"

function BasketProductCard() {
    return (
        <div className="rounded-xl bg-respawn-dark-grey p-5 drop-shadow-lg w-full max-w-5/6 md:flex md:gap-5 lg:max-w-5/6 lg:justify-between">
            <div className="flex gap-5">
                <SquareDashedPlus size={200} className="w-1/3 h-full border"/>
                <div className="flex flex-col w-2/3">
                    <div className="flex justify-between md:mt-3">
                        <p className="text-respawn-pink">KOLLEKTION</p>
                        <Trash2 className="m-2 md:hidden" />
                    </div>
                    <div className="flex flex-col mt-1">
                        <h3>Produkt</h3>
                        <p className="text-white/75">STYCKPRIS 100 SEK</p>
                    </div>
                </div>
            </div>
            <div className="flex justify-between mt-5 md:w-full md:max-w-1/2 md:justify-between md:items-center md:m-0 lg:max-w-1/2">
                <p className="bg-respawn-black py-1 px-5 rounded-xl">- 2 +</p>
                <h3 className="text-2xl">200 SEK</h3>
                <Trash2 className="hidden md:flex md:mb-1" />
            </div>
        </div>
    )
}

export default BasketProductCard