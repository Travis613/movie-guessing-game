import { Delete, Send } from "lucide-react";

interface GuessInputProps {
  onSetGuesses: () => void;
  input: string;
  onSetInput: (newInput: string) => void;
}

export function GuessInput({
  onSetGuesses,
  input,
  onSetInput,
}: GuessInputProps) {
  return (
    <div className="flex justify-center items-center gap-4 mt-30">
      <input
        value={input}
        onChange={(e) => onSetInput(e.target.value)}
        placeholder="Guess a movie title..."
        className="p-4 rounded-2xl w-7/12 bg-white border border-gray-200"
      />
      <button
        onClick={() => {
          onSetInput("");
        }}
        className="text-sm font-medium text-gray-500 p-4 rounded-2xl bg-white border border-gray-200 hover:bg-blue-50 flex items-center gap-1"
      >
        <Delete size={15} />
        Clear
      </button>
      <button
        onClick={() => onSetGuesses()}
        className="p-4 rounded-2xl text-white flex items-center gap-1 bg-amber-400 border border-gray-200 hover:bg-amber-500 text-sm font-medium"
      >
        Guess
        <Send size={15} />
      </button>
    </div>
  );
}
