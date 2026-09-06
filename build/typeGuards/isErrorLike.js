/** Confirms that the expected properties of an ErrorLike are of the expected types. */
function checkProperties(err) {
    return typeof (err.message) === "string"
        && typeof (err.name) === "string"
        && (err.cause === undefined || _isErrorLike(err.cause))
        && (err.stack === undefined || typeof (err.stack) === "string");
}
/** An internal type guard to confirm that the object given is an Error or has the expected properties of an Error. */
function _isErrorLike(err) {
    if (err) {
        if (err instanceof Error) {
            return true;
        }
        const type = Object.prototype.toString.call(err);
        if (type === "[object Error]" || type === "[object Object]") {
            return checkProperties(err);
        }
    }
    return false;
}
/**
 * Confirms that the given err is a valid ErrorLike.
 * If arg is given, then the ErrorLike will be type guarded accordingly.
 */
export function isErrorLike(err, arg) {
    if (_isErrorLike(err)) {
        if (typeof (arg) === "string") {
            return err.message === arg
                || err.name === arg;
        }
        if (typeof (arg) === "function") {
            return arg(err);
        }
        return true;
    }
    return false;
}
