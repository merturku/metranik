import { kazanDairesiAkisi, motorBeslemeAkisi, kolonTemelAkisi, kanalFanAkisi, type AkisTanim } from "@metranik/core-calc";

export const AKISLAR: AkisTanim[] = [kazanDairesiAkisi, motorBeslemeAkisi, kolonTemelAkisi, kanalFanAkisi];

export function akisBul(id: string): AkisTanim | undefined {
  return AKISLAR.find((a) => a.id === id);
}
