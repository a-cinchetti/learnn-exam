import { describe, it, expect } from "vitest";
import {getWinner} from "./GameRules.tsx";

describe("getWinner", () => {
    it("returns draw when both players choose the same", () => {
        expect(getWinner("rock", "rock")).toBe("draw");
    });

    it("rock beats scissors", () => {
        expect(getWinner("rock", "scissors")).toBe("player1");
    });

    it("paper beats rock", () => {
        expect(getWinner("paper", "rock")).toBe("player1");
    });

    it("scissors loses to rock", () => {
        expect(getWinner("scissors", "rock")).toBe("player2");
    });
});