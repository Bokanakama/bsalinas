import { useEffect, useState } from "react";
import { Droplet, Flame, Coins, Home, Skull, Footprints } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Animal } from "@/components/Animal";
import * as G from "@/lib/game";
import { BANQUET_FLAMES, BANQUET_LAPS, BLOOD_COST, FLIGHT_LAPS, TRIBUTE_COST } from "@/lib/esquecidos";

const clock = (ms: number) => { const t = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };

/** Shared view of the two-act crisis and the card tremor; the phone version adds the sacrifice buttons. */
export function DreadPanel({ state, playerId, act }: { state: G.GameState; playerId?: string; act?: (type: string, payload?: Record<string, unknown>) => void }) {
  const [now, setNow] = useState(0);
  const [square, setSquare] = useState("");
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (G.cityOf(state) !== "esquecidos" || state.curse || state.phase !== "playing") return null;
  const actNow = G.dreadAct(state);
  const d = state.dread;
  const alive = state.players.filter((p) => !p.out);
  const minLaps = Math.min(...alive.map((p) => p.laps ?? 0));
  const me = state.players.find((p) => p.id === playerId);
  const tremor = state.drift ? <p className="text-xs text-muted-foreground" role="timer">Terremoto dos cards em <strong className="text-foreground">{now ? clock(state.drift.nextAt - now) : "—"}</strong></p> : null;

  if (actNow === "banquet" && d?.banquet) {
    const b = d.banquet;
    const left = BANQUET_FLAMES - b.offerings.length;
    const sanity = me ? d.sanity[me.id] ?? 100 : 0;
    const mine = Object.entries(state.owners).filter(([, o]) => o === playerId);
    const blocked = !me || me.out || state.moving;
    return <section aria-label="O Banquete das Sombras" className="dread-panel dread-banquet border-y border-destructive/60 py-3">
      <div className="flex items-center justify-between gap-2"><h2 className="font-display text-lg text-destructive"><Skull className="mr-1 inline size-5" />O Banquete das Sombras</h2><strong className="font-display text-xl" role="timer">{now ? clock(b.deadline - now) : "—"}</strong></div>
      <div className="my-2 flex justify-center gap-3" aria-label={`${left} de ${BANQUET_FLAMES} Chamas Negras acesas`}>{Array.from({ length: BANQUET_FLAMES }, (_, i) => <Flame key={i} className={`size-9 ${i < left ? "black-flame" : "text-muted-foreground opacity-30"}`} />)}</div>
      <p className="text-sm">A Entidade quer <strong>{left}</strong> sacrifício{left === 1 ? "" : "s"}. Qualquer jogador pode oferecer a qualquer momento.</p>
      {b.offerings.length > 0 && <p className="mt-1 text-xs text-muted-foreground">Já sacrificaram: {b.offerings.map((o) => state.players.find((p) => p.id === o.playerId)?.name).join(", ")}</p>}
      {me && act && <div className="mt-3 grid gap-2">
        <p className="text-xs font-semibold">Sua sanidade · {sanity}%</p>
        <Button variant="destructive" className="h-auto min-h-12 whitespace-normal" disabled={blocked || sanity < BLOOD_COST} onClick={() => act("offerSacrifice", { kind: "blood" })}><Droplet />Sangue · −{BLOOD_COST} de sanidade</Button>
        <Button variant="destructive" className="h-auto min-h-12 whitespace-normal" disabled={blocked || !!state.pending || me.balance < TRIBUTE_COST} onClick={() => act("offerSacrifice", { kind: "tribute" })}><Coins />Tributo · {G.money(TRIBUTE_COST)}</Button>
        {mine.length > 0 && <div className="flex gap-2"><select aria-label="Imóvel para queimar" value={square} onChange={(e) => setSquare(e.target.value)} className="min-h-12 min-w-0 flex-1 rounded-md border border-input bg-background px-2 text-sm"><option value="">Escolher imóvel</option>{mine.map(([i]) => <option key={i} value={i}>{G.boardFor(state)[Number(i)]?.name}</option>)}</select><Button variant="destructive" className="min-h-12" disabled={blocked || !!state.pending || !square} onClick={() => { act("offerSacrifice", { kind: "property", square: Number(square) }); setSquare(""); }}><Home />Queimar</Button></div>}
        <p className="text-xs text-muted-foreground">Se o tempo acabar: todos perdem 30% do saldo, e quem não sacrificou perde 50%.</p>
      </div>}
      <div className="mt-2">{tremor}</div>
    </section>;
  }

  if (actNow === "flight" && d?.flight) {
    const f = d.flight;
    const safe = me ? G.hasEscaped(state, me.id) : false;
    const steps = me ? (G.boardFor(state).length - me.pos) % G.boardFor(state).length || G.boardFor(state).length : 0;
    return <section aria-label="A Fuga das Trevas" className="dread-panel dread-flight border-y border-secondary/70 py-3">
      <div className="flex items-center justify-between gap-2"><h2 className="font-display text-lg text-secondary"><Footprints className="mr-1 inline size-5" />A Fuga das Trevas</h2><strong className="font-display text-xl" role="timer">{now ? clock(f.deadline - now) : "—"}</strong></div>
      <p className="text-sm">Passem pelo <strong>Altar do Início</strong> antes do fim. Quem ficar para trás perde 50% do saldo, e então a partida termina.</p>
      <p className="mt-1 text-xs text-muted-foreground">Próximo bairro devorado em {now ? clock(f.nextFogAt - now) : "—"} · {f.fogGroups.length}/8 bairros</p>
      {me && <p role="status" className={`mt-2 font-display text-lg ${safe ? "text-success" : "text-destructive"}`}>{safe ? "Você está a salvo na luz" : `Faltam ${steps} casas até o Início`}</p>}
      <ul className="mt-2 grid grid-cols-2 gap-1">{alive.map((p) => <li key={p.id} className="flex items-center gap-1 text-xs"><Animal id={p.animal} className="size-6 object-contain" /><span className="min-w-0 flex-1 truncate">{p.name}</span><span className={G.hasEscaped(state, p.id) ? "font-bold text-success" : "text-muted-foreground"}>{G.hasEscaped(state, p.id) ? "salvo" : "na névoa"}</span></li>)}</ul>
      <div className="mt-2">{tremor}</div>
    </section>;
  }

  const next = !d?.banquet ? `O Banquete desperta quando todos completarem ${BANQUET_LAPS} voltas · ${Math.min(minLaps, BANQUET_LAPS)}/${BANQUET_LAPS}` : !d.flight ? `A Fuga começa quando todos completarem ${FLIGHT_LAPS} voltas · ${Math.min(minLaps, FLIGHT_LAPS)}/${FLIGHT_LAPS}` : null;
  return <section aria-label="Presságios" className="dread-panel space-y-1 border-y border-border py-2">
    {d?.banquet?.result && <p className="text-xs font-semibold">{d.banquet.result === "won" ? "A Entidade dorme… por enquanto." : "A Entidade se alimentou de vocês."}</p>}
    {next && <p className="text-xs text-muted-foreground">{next}</p>}
    {tremor}
  </section>;
}
