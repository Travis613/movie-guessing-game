import {FileText, HelpCircle} from "lucide-react";

export function HintCard(){
    return (
        <div className="flex justify-center mt-3">
            <div className="w-8/12 border-2 pb-8 px-8 pt-10 border-gray-200 rounded-3xl bg-white">
                <div className="flex items-center gap-2">
                    <div className="border border-amber-400 bg-amber-50 text-amber-700 rounded-xl p-2">
                        <HelpCircle/>
                    </div>
                    <p className="text-2xl text-amber-700 bold">
                        Hint
                    </p>
                </div>
                <div className="flex justify-center py-2">
                    <hr className="border-gray-100 w-11/12" />
                </div>
                <div className="border border-amber-400 bg-amber-50 p-3 rounded-xl">
                    <div className="text-amber-700 flex mb-2 items-center gap-2">
                        <FileText size={15}/>
                        <p>
                            Plot
                        </p>
                    </div>
                    <p>
                        "A skilled thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O."
                    </p>
                </div>
            </div>
        </div>
    )
}