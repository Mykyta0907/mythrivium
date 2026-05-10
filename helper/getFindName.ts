export const getFindName = <T extends { name: string }>(
    array: T[],
    name: string,
): T | undefined => {
  return array.find((item) => item.name === name);
};