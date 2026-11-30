import { Skeleton } from "@/components/ui/skeleton";
import { ConnectionStatus } from "@/components/ConnectionStatus";

export function RoomSkeleton({ online, failed = false, master = false }: { online: boolean; failed?: boolean; master?: boolean }) {
  return <main aria-busy="true" className="azulejo flex min-h-dvh items-center justify-center p-4">
    <div className={`w-full space-y-4 ${master ? "max-w-3xl" : "max-w-sm"}`}>
      <ConnectionStatus online={online} syncing failed={failed} />
      <p role="status" className="text-center font-display">{master ? "Montando o tabuleiro…" : "Conectando à sala…"}</p>
      <div aria-hidden="true" className="space-y-4">
        <Skeleton className={master ? "h-64 w-full" : "h-40 w-full"} />
        <Skeleton className="h-8 w-2/3" /><Skeleton className="h-14 w-full" />
        <div className="grid grid-cols-2 gap-3"><Skeleton className="h-24" /><Skeleton className="h-24" /></div>
      </div>
    </div>
  </main>;
}