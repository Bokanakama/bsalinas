import { useEffect, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const UPDATE_VERSION = "2026-11-30-dois-atos";
const NOTES = [
  "🦆 6 bichinhos novos: Tucano, Arara Azul, Macaquinho, Boto, Bicho-Preguiça e Pato.",
  "😂 Reações: toque num emoji e ele aparece flutuando na TV.",
  "✨ Quem fecha todas as casas de uma cor ganha brilho dourado no tabuleiro.",
  "🚨 Alarme quando alguém paga um aluguel pesado.",
  "🏛️ Financiamento no leilão: sem saldo? O Banco empresta até o valor do imóvel e você continua com dinheiro no bolso.",
  "💸 Pague o empréstimo quando sobrar Boró: B$ 50, B$ 100 ou quite tudo. Enquanto dever, não dá para construir.",
  "⏱️ Bônus de B$ 400 no Início: 2 minutos para 2 jogadores e +1 minuto por jogador a mais.",
  "📣 Narração animada quando começa um leilão.",
  "📰 Gazeta mais compacta em todos os tabuleiros.",
];
const CITY_NOTES: Partial<Record<string, string[]>> = {
  esquecidos: [
    "🌋 A cada 2 minutos, dois cards quaisquer do mapa trocam de lugar; o par anterior volta antes.",
    "🔥 O Banquete das Sombras acorda quando todos completam 2 voltas: apaguem 3 Chamas Negras com sacrifícios.",
    "🌫️ A Fuga das Trevas começa na 4ª volta de todos: passem pelo Início antes que a névoa engula a cidade.",
  ],
  selva: [
    "🐆 Rugido da Onça na TV quando ela anda pelo tabuleiro.",
    "💎 Altar das Relíquias mostra quem está perto de vencer.",
  ],
};
const BASE_KEY = "boro-update-seen";

/** Notas gerais + as do tabuleiro atual; notas de outro tabuleiro nunca entram. */
export function notesFor(city: string): string[] {
  return [...NOTES, ...(CITY_NOTES[city] ?? [])];
}

/** Aviso de novidades no celular, mostrado uma vez por versão. */
export function UpdateNotes({ city }: { city: string }) {
  const KEY = `${BASE_KEY}-${city}`;
  const notes = notesFor(city);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => { try { if (localStorage.getItem(KEY) !== UPDATE_VERSION) setOpen(true); } catch { /* sem storage */ } }, [KEY]);
  if (!open) return null;
  const close = () => { try { localStorage.setItem(KEY, UPDATE_VERSION); } catch { /* ignore */ } setOpen(false); };
  return (
    <aside className="border-y border-border py-1" aria-label="Novidades">
      <div className="flex items-center gap-2">
        <Button variant="ghost" className="h-11 min-w-0 flex-1 justify-between px-2" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}><span className="truncate">✨ Novidades no jogo</span><ChevronDown className={expanded ? "rotate-180" : ""} /></Button>
        <Button variant="ghost" size="icon" className="size-11" onClick={close} aria-label="Dispensar novidades" title="Dispensar novidades"><X /></Button>
      </div>
      {expanded && <ul className="my-3 space-y-2 px-2 text-sm">{notes.map((n) => <li key={n}>{n}</li>)}</ul>}
    </aside>
  );
}
