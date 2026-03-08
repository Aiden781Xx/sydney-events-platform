export const changeDetector = {
  hasChanged(_old: Record<string, unknown>, _new: Record<string, unknown>): boolean {
    return JSON.stringify(_old) !== JSON.stringify(_new);
  },
};
