interface HintCardProps {
  hint: string;
  guesses: number;
}

export function HintCard({ hint, guesses }: HintCardProps) {
  return (
    <div className="flex justify-center mt-3">
      <div className="w-fit border-2 pb-8 px-8 pt-10 border-gray-200 rounded-3xl bg-white">
        <div className="flex items-center gap-2"></div>
        <div className="border border-amber-400 bg-amber-50 p-3 rounded-xl">
          <img
            alt="movie poster"
            style={
              guesses < 5
                ? { filter: `blur(${Math.max(0, 20 - guesses * 4)}px)` }
                : { filter: "blur(0px)" }
            }
            src={hint}
            className="w-60 aspect-2/3 object-cover rounded-md"
          />
        </div>
      </div>
    </div>
  );
}
