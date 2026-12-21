import { useCallback, useSyncExternalStore } from "react";

// Hydration-safe media query. The server cannot know the screen size, so it (and the browser's
// first render) uses `false`; React then switches to the real value right after hydration.
// Reading window.matchMedia during the first render instead makes the HTML differ on phones
// and React throws a hydration error (#418).
export function useMediaQuery(query) {
    const subscribe = useCallback(
        (onChange) => {
            const list = window.matchMedia(query);
            list.addEventListener("change", onChange);
            return () => list.removeEventListener("change", onChange);
        },
        [query],
    );

    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(query).matches,
        () => false,
    );
}
