/** Used to get the keys of an enum. Use the following syntax: keys<typeof Enum>(Enum); */
export function getEnumKeys(_enum) {
    return Object.keys(_enum)
        .filter(key => typeof (_enum[key]) === "number");
}
