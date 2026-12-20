import { Truck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function BasketOverview() {
    return (
        <div className="mt-6 flex flex-col gap-4 rounded-xl bg-respawn-dark-grey p-5 drop-shadow-lg w-full max-w-5/6 lg:max-w-5/6">
            <h2>Ordersammanfattning</h2>
            <div className="flex flex-col gap-2 bg-respawn-light-grey/15 p-3 rounded-xl">
                <div className="flex gap-3 text-respawn-pink">
                    <Truck />
                    <p>ALLTID FRI FRAKT!</p>
                </div>
                <div className="h-3 rounded-xl w-full bg-linear-to-r from-respawn-dusty via-respawn-pink to-white"></div>
            </div>
            <div className="flex justify-between mt-3">
                <h2 className="text-3xl">Totalsumma:</h2>
                <h2>200 SEK</h2>
            </div>
            <Link to="/checkout" className="bg-respawn-pink text-respawn-dark-pink w-full flex gap-2 py-3 px-6 rounded-xl self-center justify-center font-semibold">
                GÅ TILL KASSAN
                <ArrowRight />
            </Link>
        </div>
    )
}

export default BasketOverview