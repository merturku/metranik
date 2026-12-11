import { kazanDairesiAkisi, motorBeslemeAkisi, kolonTemelAkisi, kanalFanAkisi, yalitimGeriOdemeAkisi, gesDiziAkisi, gesGeriOdemeAkisi, sprinklerSistemiAkisi, kompanzasyonSistemiAkisi, type AkisTanim } from "@metranik/core-calc";

export const AKISLAR: AkisTanim[] = [kazanDairesiAkisi, motorBeslemeAkisi, kolonTemelAkisi, kanalFanAkisi, yalitimGeriOdemeAkisi, gesDiziAkisi, gesGeriOdemeAkisi, sprinklerSistemiAkisi, kompanzasyonSistemiAkisi];

export function akisBul(id: string): AkisTanim | undefined {
  return AKISLAR.find((a) => a.id === id);
}
