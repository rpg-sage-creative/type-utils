/** Convenience method for: typeof(value) === "number" && isFinite(value) */
export function isFiniteNumber(value) {
    return typeof (value) === "number" && isFinite(value);
}
