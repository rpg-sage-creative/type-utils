import { getEnumKeys } from "./getEnumKeys.js";
import { getEnumValues } from "./getEnumValues.js";
import { parseEnum } from "./parseEnum.js";
/** Provides functionality common to all TypeScript enum "objects". */
export const Enum = { keys: getEnumKeys, parse: parseEnum, values: getEnumValues };
;
