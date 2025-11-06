import type {Choice, Winner} from "../../utils/GameRules.tsx";


interface ResultProps {
    playerChoice: Choice;
    computerChoice: Choice;
    winner: Winner;
    onReset: () => void;
}

export default function Result({ playerChoice, computerChoice, winner, onReset }: ResultProps) {
    const message =
        winner === "draw"
            ? "Pareggio!"
            : winner === "player1"
                ? "Hai vinto!"
                : "Hai perso!";

    return (
        <div className="text-center">
            <p>Umano: <strong>{playerChoice}</strong></p>
            <p>Computer: <strong>{computerChoice}</strong></p>
            <h2 className="text-xl font-bold mt-2">{message}</h2>
            <button
                onClick={onReset}
                className="mt-4 px-4 py-2 border rounded-lg hover:bg-gray-100"
            >
                Nuova partita
            </button>
        </div>
    );
}
