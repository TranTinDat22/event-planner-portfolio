// Returns a string of class names, filtering out falsy values (false, null, undefined, '').
// Useful for conditionally joining CSS class names in React or similar frameworks.
export function className(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
