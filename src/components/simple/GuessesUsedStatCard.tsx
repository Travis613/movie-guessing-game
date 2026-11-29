interface GuessesUsedStatCardProps{
    guesses: number;
}

export function GuessesUsedStatCard({guesses}: GuessesUsedStatCardProps) {
    return (
        <div className="border-2 border-gray-200 rounded-xl h-25 w-50 bg-white py-3">
            <p className="text-center text-xs font-semibold text-gray-500">
                GUESSES USED
            </p>
            <div className="flex gap-1 justify-center items-baseline py-1">
                <p className="text-3xl font-bold text-amber-400">
                    {guesses}
                </p>
                <p className="text-sm text-gray-500">
                    /5
                </p>
            </div>
            <div className="flex justify-center pt-1">
                <div className="flex rounded-2xl w-11/12 h-2 bg-slate-50">
                    <div style={{width:`${guesses * 20}%`}} className="rounded-2xl bg-amber-400"></div>
                </div>
            </div>
        </div>
    )
}