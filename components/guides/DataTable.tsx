export type Table = {
  caption: string;
  head: string[];
  /** The first cell of each row is its row header. */
  rows: string[][];
};

// Fits a phone without sideways scrolling. Two short columns, or several
// columns of figures, simply get tighter. Three columns of prose stack: each
// row becomes a block with its column names inline. The explicit roles keep it
// a table for screen readers once CSS turns the rows into blocks.
export default function DataTable({ caption, head, rows }: Table) {
  const stack = head.length === 3;
  const cell = stack
    ? "block px-4 pb-3 sm:table-cell sm:px-5 sm:py-3"
    : "px-2.5 py-3 first:pl-4 last:pr-4 sm:px-5 sm:first:pl-5 sm:last:pr-5";
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
      <table
        role="table"
        className={`w-full text-left text-sm leading-relaxed text-ink-2 sm:text-[15px] ${
          stack ? "block sm:table" : ""
        }`}
      >
        <caption
          className={`px-4 pt-4 text-left text-sm text-ink-3 sm:px-5 ${
            stack ? "block pb-4 sm:table-caption sm:pb-0" : ""
          }`}
        >
          {caption}
        </caption>
        <thead role="rowgroup" className={stack ? "sr-only sm:not-sr-only sm:table-header-group" : ""}>
          <tr role="row">
            {head.map((h) => (
              <th
                key={h}
                role="columnheader"
                scope="col"
                className={`font-medium text-ink ${
                  stack ? "sm:px-5 sm:py-3" : cell
                }`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={stack ? "block sm:table-row-group" : ""}>
          {rows.map(([first, ...rest]) => (
            <tr
              key={first}
              role="row"
              className={`border-t border-line align-top ${stack ? "block pt-3 sm:table-row" : ""}`}
            >
              <th role="rowheader" scope="row" className={`font-medium text-ink ${cell} ${stack ? "max-sm:pb-1" : ""}`}>
                {first}
              </th>
              {rest.map((value, i) => (
                <td key={head[i + 1]} role="cell" className={`tabular-nums ${cell} ${stack ? "max-sm:pb-1 max-sm:last:pb-3" : ""}`}>
                  {stack && (
                    <span className="text-ink-3 sm:hidden" aria-hidden>
                      {head[i + 1]}:{" "}
                    </span>
                  )}
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
