/** Logic-file token names (camelCase) → CSS variable. */
export const tv = (name: string) =>
  name === "transparent"
    ? "transparent"
    : `var(--${name.replace(/([A-Z])/g, "-$1").toLowerCase()})`;
