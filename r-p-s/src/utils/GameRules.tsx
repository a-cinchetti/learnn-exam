export type Choice = "rock" | "paper" | "scissors";
export type Winner = "player1" | "player2" | "draw";

export const CHOICES: Choice[] = ["rock", "paper", "scissors"];

const RULES: Record<Choice, Choice[]> = {
    rock: ["scissors"],
    paper: ["rock"],
    scissors: ["paper"],
};

export function getComputerChoice(): Choice {
    const randomIndex = Math.floor(Math.random() * CHOICES.length);
    return CHOICES[randomIndex];
}

export function getWinner(player1: Choice, player2: Choice): Winner {
    if (player1 === player2) return "draw";
    if (RULES[player1].includes(player2)) return "player1";
    return "player2";
}
