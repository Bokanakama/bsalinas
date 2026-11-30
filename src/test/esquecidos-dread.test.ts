import { describe, expect, it } from "vitest";
import * as G from "@/lib/game";
import { ALTARS, BANQUET_MS, DRIFT_MS, FLIGHT_FOG_MS, FLIGHT_MS } from "@/lib/esquecidos";

const playing = () => G.start(G.join(G.join(G.newState("esquecidos"), "a", "Ana", "gato"), "b", "Bia", "coelho"));
const laps = (s: G.GameState, a: number, b = a) => ({ ...s, players: s.players.map((p) => ({ ...p, laps: p.id === "a" ? a : b })) });
const bal = (s: G.GameState, id: string) => s.players.find((p) => p.id === id)?.balance ?? 0;
const banquet = () => G.horrorTick(laps(playing(), 2), 1000);

describe("Esquecidos card drift every two minutes", () => {
  it("swaps two cards only after two minutes, never a corner", () => {
    const s = G.horrorTick(playing(), 0);
    expect(s.drift?.nextAt).toBe(DRIFT_MS);
    expect(G.horrorTick(s, DRIFT_MS - 1)).toBe(s);
    const n = G.horrorTick(s, DRIFT_MS, 0.5);
    const [a, b] = n.drift?.last ?? [];
    expect(a).toBeDefined();
    expect(ALTARS).not.toContain(a);
    expect(ALTARS).not.toContain(b);
    expect(G.boardFor(n)[a!]?.name).toBe(G.boardFor(s)[b!]?.name);
    expect(n.drift?.nextAt).toBe(2 * DRIFT_MS);
  });
  it("can move non-property cards and returns the previous pair before the next swap", () => {
    const s = G.horrorTick(playing(), 0);
    const kinds = new Set<string>();
    let n = s;
    for (let k = 1; k <= 12; k++) {
      const prev = n.drift?.last;
      n = G.horrorTick(n, k * DRIFT_MS, (k * 0.137) % 1);
      const [a, b] = n.drift?.last ?? [];
      for (const i of [a!, b!]) kinds.add(G.boardFor(playing())[i]!.kind);
      const moved = G.boardFor(n).flatMap((sq, i) => sq !== G.boardFor(playing())[i] ? [i] : []);
      expect(moved.sort()).toEqual([a, b].sort());
      if (prev) expect(prev.some((i) => i === a || i === b)).toBe(false);
    }
    expect([...kinds].some((k) => k !== "property")).toBe(true);
  });
  it("owners and buildings travel with their card", () => {
    const s = G.horrorTick(playing(), 0);
    const n0 = G.horrorTick(s, DRIFT_MS, 0);
    const [a] = n0.drift!.last!;
    const owned = { ...s, owners: { [a]: "a" }, houses: { [a]: 2 } };
    const n = G.horrorTick(owned, DRIFT_MS, 0);
    const slot = G.boardFor(n).findIndex((sq) => sq === G.boardFor(s)[a]);
    expect(n.owners[slot]).toBe("a");
    expect(n.houses?.[slot]).toBe(2);
  });
});

describe("Act 1: Banquete das Sombras", () => {
  it("awakens only when every player completed two laps", () => {
    expect(G.horrorTick(laps(playing(), 2, 1), 1000).dread).toBeUndefined();
    expect(G.dreadAct(banquet())).toBe("banquet");
  });
  it("keeps the bank open during the banquet", () => {
    expect(G.startBonus(banquet())).toBe(200);
    expect(G.horrorActive(banquet())).toBe(false);
  });
  it("blood costs 40 sanity, tribute B$ 250, a burned property loses its owner", () => {
    let s = banquet();
    s = G.offerSacrifice(s, "a", "blood");
    expect(s.dread?.sanity["a"]).toBe(60);
    const before = bal(s, "b");
    s = G.offerSacrifice(s, "b", "tribute");
    expect(bal(s, "b")).toBe(before - 250);
    expect(G.dreadAct(s)).toBe("banquet");
    s = G.offerSacrifice({ ...s, owners: { 1: "a" }, houses: { 1: 1 } }, "a", "property", 1);
    expect(s.owners[1]).toBeUndefined();
    expect(s.dread?.banquet?.result).toBe("won");
    expect(G.dreadAct(s)).toBeNull();
  });
  it("refuses blood below 40 sanity and burning someone else's property", () => {
    const s = banquet();
    const low = { ...s, dread: { ...s.dread!, sanity: { a: 39, b: 100 } } };
    expect(G.offerSacrifice(low, "a", "blood")).toBe(low);
    const owned = { ...s, owners: { 1: "b" } };
    expect(G.offerSacrifice(owned, "a", "property", 1)).toBe(owned);
  });
  it("on timeout everyone loses 30%, and players who offered nothing lose 50%", () => {
    const s = G.offerSacrifice(banquet(), "a", "blood");
    const n = G.horrorTick(s, 1000 + BANQUET_MS);
    expect(n.dread?.banquet?.result).toBe("lost");
    expect(bal(n, "a")).toBe(Math.floor(bal(s, "a") * 0.7));
    expect(bal(n, "b")).toBe(bal(s, "b") - Math.floor(bal(s, "b") * 0.5));
  });
});

describe("Act 2: Fuga das Trevas", () => {
  const flight = () => {
    const won = G.offerSacrifice(G.offerSacrifice(G.offerSacrifice(banquet(), "a", "blood"), "b", "blood"), "a", "blood");
    return G.horrorTick(laps(won, 4), 2000);
  };
  it("starts only after the banquet and when every player completed four laps", () => {
    expect(G.horrorTick(laps(banquet(), 4), 2000).dread?.flight).toBeUndefined();
    const won = G.offerSacrifice(G.offerSacrifice(G.offerSacrifice(banquet(), "a", "blood"), "b", "blood"), "a", "blood");
    expect(G.horrorTick(laps(won, 4, 3), 2000).dread?.flight).toBeUndefined();
    expect(G.dreadAct(flight())).toBe("flight");
  });
  it("fog devours a district every 30 seconds with no rent there", () => {
    const n = G.horrorTick(flight(), 2000 + FLIGHT_FOG_MS, 0);
    const square = n.dread!.flight!.consumed[0]!;
    expect(G.rentFor({ ...n, owners: { [square]: "a" } }, square)).toBe(0);
  });
  it("ends the match once everyone passed the Início again, winner by net worth", () => {
    const s = flight();
    const rich = { ...s, players: s.players.map((p) => ({ ...p, balance: p.id === "b" ? 5000 : 100 })) };
    const n = G.horrorTick(laps(rich, 5), 3000);
    expect(n.phase).toBe("over");
    expect(n.winner).toBe("b");
    expect(bal(n, "a")).toBe(100);
  });
  it("on timeout players left behind lose 50% of their balance", () => {
    const s = laps(flight(), 5, 4);
    const n = G.horrorTick(s, 2000 + FLIGHT_MS);
    expect(n.phase).toBe("over");
    expect(bal(n, "a")).toBe(bal(s, "a"));
    expect(bal(n, "b")).toBe(bal(s, "b") - Math.floor(bal(s, "b") * 0.5));
  });
});

describe("Legacy rooms", () => {
  it("rooms with a saved ritual never receive the new acts", () => {
    const legacy = G.awakenLegacyCurse({ ...laps(playing(), 4), round: 8 }, 1000);
    const n = G.horrorTick(legacy, 5000);
    expect(n.dread).toBeUndefined();
    expect(n.drift).toBeUndefined();
  });
});
