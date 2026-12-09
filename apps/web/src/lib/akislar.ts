import { kazanDairesiAkisi, motorBeslemeAkisi, kolonTemelAkisi, type AkisTanim } from "@metranik/core-calc";

export const AKISLAR: AkisTanim[] = [kazanDairesiAkisi, motorBeslemeAkisi, kolonTemelAkisi];

export function akisBul(id: string): AkisTanim | undefined {
  return AKISLAR.find((a) => a.id === id);
}
