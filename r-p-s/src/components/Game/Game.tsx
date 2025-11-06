import { useState } from "react";
import Result from "../Result/Result.tsx";
import {type Choice, CHOICES, getComputerChoice, getWinner, type Winner} from "../../utils/GameRules.tsx";
import "./Game.scss";

export default function Game() {
    const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
    const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
    const [winner, setWinner] = useState<Winner | null>(null);
    const [mode, setMode] = useState<"human" | "computer">("human");

    function play(choice?: Choice) {
        const human = mode === "human" ? choice! : getComputerChoice();
        const cpu = getComputerChoice();
        setPlayerChoice(human);
        setComputerChoice(cpu);
        setWinner(getWinner(human, cpu));
    }

    function reset() {
        setPlayerChoice(null);
        setComputerChoice(null);
        setWinner(null);
    }

    return (
        <div className="game-container">
            <h1>Carta, Forbice, Sasso</h1>

            <div>
                <label htmlFor="mode">Modalità: </label>
                <select
                    id="mode"
                    value={mode}
                    onChange={(e) => setMode(e.target.value as "human" | "computer")}
                >
                    <option value="human">Umano vs Computer</option>
                    <option value="computer">Computer vs Computer</option>
                </select>
            </div>

            {!winner ? (
                <div>
                    {mode === "human" ? (
                        <div className="choices">
                            {CHOICES.map((choice) => (
                                <button key={choice} onClick={() => play(choice)}>
                                    {choice}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <button onClick={() => play()}>Gioca CPU vs CPU</button>
                    )}
                </div>
            ) : (
                <div className="result">
                    <Result
                        playerChoice={playerChoice!}
                        computerChoice={computerChoice!}
                        winner={winner}
                        onReset={reset}
                    />
                </div>
            )}
        </div>
    );
}
