// With CUSTOM_ELEMENTS_SCHEMA a custom event reaches the template as a plain `Event`:
// the payload has to be narrowed by hand.
export function detailOf<T>(event: Event): T {
  return (event as CustomEvent<T>).detail;
}
