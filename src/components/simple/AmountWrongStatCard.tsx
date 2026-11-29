import {XCircle} from "lucide-react";

export function AmountWrongStatCard(){
    return (
        <div className="border-2 border-gray-200 rounded-xl h-25 w-50 bg-white py-3">
            <div className="flex items-center text-sm font semi-bold justify-center text-red-700 gap-1">
                <XCircle size={15}/>
                <p>Amount Wrong</p>
            </div>
            <div className="flex  text-3xl font-bold justify-center text-red-700">
                0
            </div>
            <div className="text-sm text-slate-500 flex justify-center">
                Missed Movies
            </div>
        </div>
    )
}