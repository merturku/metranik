import { kazanDairesiAkisi, motorBeslemeAkisi, type AkisTanim } from "@metranik/core-calc";

export const AKISLAR: AkisTanim[] = [kazanDairesiAkisi, motorBeslemeAkisi];

export function akisBul(id: string): AkisTanim | undefined {
  return AKISLAR.find((a) => a.id === id);
}
