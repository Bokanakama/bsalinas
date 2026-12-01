import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.hoisted(() => vi.fn());
vi.mock("@/lib/room", () => ({ sendAction: send }));
import { usePlayerAction } from "@/hooks/usePlayerAction";

describe("Player action delivery", () => {
  beforeEach(() => { send.mockReset(); let next = 0; vi.stubGlobal("crypto", { randomUUID: () => `action-${++next}` }); });
  afterEach(() => vi.unstubAllGlobals());

  it("blocks concurrent taps synchronously, even before React renders pending", async () => {
    let finish: (ok: boolean) => void = () => {};
    send.mockReturnValue(new Promise<boolean>((resolve) => { finish = resolve; }));
    const hook = renderHook(() => usePlayerAction("ABCD", "player", "revision-1"));
    let first: Promise<boolean> | undefined;
    await act(async () => {
      first = hook.result.current.act("buy", { accept: true });
      expect(await hook.result.current.act("buy", { accept: true })).toBe(false);
      expect(await hook.result.current.act("roll")).toBe(false);
    });
    expect(send).toHaveBeenCalledTimes(1);
    expect(hook.result.current.pending).toBe(true);
    await act(async () => { finish(true); await first; });
    expect(hook.result.current.pending).toBe(false);
    hook.unmount();
  });

  it("keeps the same action locked until the master snapshot changes", async () => {
    send.mockResolvedValue(true);
    const hook = renderHook(({ revision }) => usePlayerAction("ABCD", "player", revision), { initialProps: { revision: "one" } });
    await act(async () => { await hook.result.current.act("build", { square: 3 }); });
    await act(async () => { expect(await hook.result.current.act("build", { square: 3 })).toBe(false); });
    expect(send).toHaveBeenCalledTimes(1);
    hook.rerender({ revision: "two" });
    await act(async () => { await hook.result.current.act("build", { square: 3 }); });
    expect(send).toHaveBeenCalledTimes(2);
    hook.unmount();
  });

  it("reuses the delivery id after an uncertain failure to prevent duplicate charges", async () => {
    send.mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    const hook = renderHook(() => usePlayerAction("ABCD", "player", "one"));
    await act(async () => { await hook.result.current.act("offerSacrifice", { kind: "tribute" }); });
    expect(hook.result.current.failed).toBe(true);
    await act(async () => { await hook.result.current.act("offerSacrifice", { kind: "tribute" }); });
    expect(send.mock.calls[0]?.[4]).toBe("action-1");
    expect(send.mock.calls[1]?.[4]).toBe("action-1");
    expect(hook.result.current.failed).toBe(false);
    hook.unmount();
  });
});