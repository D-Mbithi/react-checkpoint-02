export function PlayerCard({name, club, position, team, jerseyNumber, age, overallRating, potentialRating, height, weight, image_URL}) {
    return (
        <>
            <div
                className="w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden backdrop-filter backdrop-blur-lg bg-opacity-80 border bg-gray-800">
                <div className="relative w-full h-80 bg-gray-900">
                    <img className="w-full h-80 object-top"
                         src={image_URL}
                         alt="PlayerList Image"
                    />
                    <div className="absolute top-4 left-4">
                        <div
                            className="rating-badge flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 text-white text-3xl font-bold rounded-full border-4 border-white shadow-lg">
                            {overallRating}
                        </div>
                    </div>
                </div>
                <div className="bg-gray-900 border-t border-gray-700">

                <div className="text-white text-center">
                    <h1 className="text-2xl font-light text-white my-2">{name}</h1>
                    <p className="text-sm font-bold font-mono text-gray-100 my-1">{position}</p>
                </div>

                <div className="p-6 bg-gray-800 border-t border-gray-700 grid grid-cols-2 gap-4 text-center">

                    <div className="flex flex-col items-center justify-start">
                        <span className="text-xs font-semibold uppercase text-gray-400">Nationality</span>
                        <span className="text-base text-white mt-1">
                            {team}
                        </span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-xs font-semibold uppercase text-gray-400">Club</span>
                        <span className="text-sm text-white mt-1">
                            {club}
                        </span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-xs font-semibold uppercase text-gray-400">Jersey #</span>
                        <span className="text-xl font-bold text-white mt-1">{jerseyNumber}</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-xs font-semibold uppercase text-gray-400">Age</span>
                        <span className="text-xl font-bold text-white mt-1">{age}</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-xs font-semibold uppercase text-gray-400">Height</span>
                        <span className="text-base font-bold text-white mt-1">{height}</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-xs font-semibold uppercase text-gray-400">Weight</span>
                        <span className="text-base font-bold text-white mt-1">{weight}</span>
                    </div>

                    <div className="col-span-2 flex flex-col items-center mt-4">
                        <span className="text-xs font-semibold uppercase text-gray-400">Potential Rating</span>
                        <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2">
                            <div className="bg-blue-500 h-2.5 rounded-full"></div>
                        </div>
                        <span className="text-sm font-bold text-white mt-1">{potentialRating}</span>
                    </div>
                </div>
                </div>
            </div>
        </>
    )
}

PlayerCard.defaultProps = {
    name: "Unknown Player",
    club: "Unknown Club",
    position: "Unknown Position",
    team: "Unknown Team",
    jerseyNumber: "N/A",
}