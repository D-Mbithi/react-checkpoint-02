import players from "../Players.js";
import {PlayerCard} from "./PlayerCard.jsx";

function PlayerList() {
    return (
        <>
            <section className=" container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                {
                    players.map(
                        player => (<PlayerCard  key={player.id} {...player} />)
                    )
                }
            </section>
        </>
    )
}

export default PlayerList;