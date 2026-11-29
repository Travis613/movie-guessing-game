import {CircleCheck} from "lucide-react";

export function AmountRightStatCard(){
    return (
        <div className="flex flex-col justify-center border-2 border-gray-200 rounded-xl h-25 w-50 bg-white py-3">
                <div className="text-green-700 text-sm font semi-bold flex justify-center items-center gap-1">
                    <CircleCheck size={15}/>
                    <p>Amount Right</p>
                </div>
                <div className="text-green-700 text-3xl font-bold flex justify-center">
                    0
                </div>
                <span className="text-sm text-slate-500 flex justify-center">
                    Solved Movies
                </span>
        </div>
    )
}