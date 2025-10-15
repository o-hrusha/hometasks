export function generateUniqueValue(base: string) {
  const uniqueSuffix = Date.now() + Math.floor(Math.random() * 1000); // Таймстемп + случайное число для уникальности
  return `${base}${uniqueSuffix}`;
}
