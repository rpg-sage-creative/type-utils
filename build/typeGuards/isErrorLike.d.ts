/** An object with the expected properties of an Error, but not necessarily a child of the Error class. */
export type ErrorLike<Name extends string = string> = {
    cause?: ErrorLike;
    message: string;
    name: Name;
    stack?: string;
};
/** A function used to type guard a known ErrorLike as a specific Error object. */
type ErrorTester<Name extends string = string, Err extends ErrorLike<Name> = ErrorLike<Name>> = (err: ErrorLike) => err is Err;
/**
 * Confirms that the given err is a valid ErrorLike.
 * If arg is given, then the ErrorLike will be type guarded accordingly.
 */
export declare function isErrorLike<Name extends string = string>(err: unknown, arg?: string | ErrorTester<Name>): err is ErrorLike<Name>;
export {};
