import { LoaderCircle, Wifi, WifiOff } from "lucide-react";

export function ConnectionStatus({ online, syncing = false, failed = false }: { online: boolean; syncing?: boolean; failed?: boolean }) {
  const Icon = !online || failed ? WifiOff : syncing ? LoaderCircle : Wifi;
  return <div role="status" className={`flex min-h-8 items-center gap-2 rounded-md bg-card px-2 py-1 text-xs font-semibold ${!online || failed ? "text-destructive" : syncing ? "text-foreground" : "text-success"}`}>
    <Icon className={`size-4 shrink-0 ${syncing && online && !failed ? "animate-spin" : ""}`} />
    {!online ? "Sem conexão · aguardando a internet" : failed ? "Conexão instável · tentando reconectar" : syncing ? "Sincronizando…" : "Conectado"}
  </div>;
}