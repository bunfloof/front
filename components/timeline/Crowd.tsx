const CUSTOMERS_PER_PERSON = 25;

// One person, with the space to the next one. It is a mask, so the color comes
// from the background, and it repeats to fill whatever it is put on.
const PERSON = { width: 14, height: 26 };
const PER_ROW = 19;
const personClass = "bg-home-teal [mask-image:url(/imgs/timeline/person.svg)]";

/** A year's customers as a crowd, one person for every 25 of them. */
export function Crowd({ customers }: { customers: number }) {
  const people = Math.max(1, Math.round(customers / CUSTOMERS_PER_PERSON));
  const fullRows = Math.floor(people / PER_ROW);
  const lastRow = people % PER_ROW;
  return (
    // Hidden from screen readers: the number itself is right above
    <div aria-hidden>
      <div
        className={personClass}
        style={{
          width: PER_ROW * PERSON.width,
          height: fullRows * PERSON.height,
        }}
      />
      <div
        className={personClass}
        style={{
          width: lastRow * PERSON.width,
          height: lastRow ? PERSON.height : 0,
        }}
      />
    </div>
  );
}
