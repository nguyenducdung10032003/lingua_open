export const HANGUL_INITIALS = [
  { char: 'ㄱ', rom: 'g', idx: 0 },
  { char: 'ㄴ', rom: 'n', idx: 2 },
  { char: 'ㄷ', rom: 'd', idx: 3 },
  { char: 'ㄹ', rom: 'r', idx: 5 },
  { char: 'ㅁ', rom: 'm', idx: 6 },
  { char: 'ㅂ', rom: 'b', idx: 7 },
  { char: 'ㅅ', rom: 's', idx: 9 },
  { char: 'ㅇ', rom: '', idx: 11 },
  { char: 'ㅈ', rom: 'j', idx: 12 },
  { char: 'ㅊ', rom: 'ch', idx: 14 },
  { char: 'ㅋ', rom: 'k', idx: 15 },
  { char: 'ㅌ', rom: 't', idx: 16 },
  { char: 'ㅍ', rom: 'p', idx: 17 },
  { char: 'ㅎ', rom: 'h', idx: 18 },
];

export const HANGUL_MEDIALS = [
  { char: 'ㅏ', rom: 'a', idx: 0 },
  { char: 'ㅑ', rom: 'ya', idx: 2 },
  { char: 'ㅓ', rom: 'eo', idx: 4 },
  { char: 'ㅕ', rom: 'yeo', idx: 6 },
  { char: 'ㅗ', rom: 'o', idx: 8 },
  { char: 'ㅛ', rom: 'yo', idx: 12 },
  { char: 'ㅜ', rom: 'u', idx: 13 },
  { char: 'ㅠ', rom: 'yu', idx: 17 },
  { char: 'ㅡ', rom: 'eu', idx: 18 },
  { char: 'ㅣ', rom: 'i', idx: 20 },
];

export const HANGUL_FINALS = [
  { char: 'Không có', rom: '', idx: 0 },
  { char: 'ㄱ', rom: 'k', idx: 1 },
  { char: 'ㄴ', rom: 'n', idx: 4 },
  { char: 'ㄹ', rom: 'l', idx: 8 },
  { char: 'ㅁ', rom: 'm', idx: 16 },
  { char: 'ㅂ', rom: 'p', idx: 17 },
  { char: 'ㅇ', rom: 'ng', idx: 21 },
];

export function composeHangulSyllable(
  initialIdx: number,
  medialIdx: number,
  finalIdx: number = 0
): string {
  const code = 0xac00 + (initialIdx * 21 + medialIdx) * 28 + finalIdx;
  return String.fromCharCode(code);
}
