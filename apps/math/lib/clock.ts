/** Single source of wall-clock time for UI code (keeps render code lint-pure and easy to fake). */
export const nowMs = (): number => Date.now();
