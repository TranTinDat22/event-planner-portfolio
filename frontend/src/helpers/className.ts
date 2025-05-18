// lib/utils.ts

export function className(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
