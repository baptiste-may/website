import type Lenis from "lenis";

declare global {
  type LenisWindow = Omit<Window, "lenis"> & { lenis?: Lenis };
}
