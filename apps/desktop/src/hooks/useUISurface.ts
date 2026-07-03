import { useCallback, useSyncExternalStore } from "react";
import { EventBus } from "../core/event-bus/EventBus";
import { Events } from "../core/event-bus/events";
import { UIStore } from "../core/stores/UIStore";
import type { UINode } from "../core/sandbox/protocol/protocol";

/**
 * Subscribe to one module's declarative UI surface. Returns the UINode the
 * module last rendered into `surfaceId` (or null), re-rendering when the module
 * pushes a new tree. A "*" surfaceId in the event means the module was disposed.
 */
export function useUISurface(moduleId: string, surfaceId: string): UINode | null {
  const subscribe = useCallback(
    (onChange: () => void) =>
      EventBus.on(Events.Ui.changed, (payload) => {
        if (payload.moduleId !== moduleId) return;
        if (payload.surfaceId === surfaceId || payload.surfaceId === "*") onChange();
      }),
    [moduleId, surfaceId],
  );

  // UIStore.get returns the stored node reference (or null), stable until the
  // module renders a new tree, so it is a safe getSnapshot.
  const getSnapshot = useCallback(() => UIStore.get(moduleId, surfaceId), [moduleId, surfaceId]);

  return useSyncExternalStore(subscribe, getSnapshot);
}
