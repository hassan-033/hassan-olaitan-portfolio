interface DataTableProps {
  caption: string;
  columns: string[];
  rows: string[][];
}

/** Plain, accessible table. Scrolls inside its own container on narrow screens. */
export function DataTable({ caption, columns, rows }: DataTableProps) {
  return (
    <div
      role="region"
      aria-label={`${caption} (scrollable)`}
      tabIndex={0}
      className="overflow-x-auto"
    >
      <table className="w-full border-collapse text-left text-small">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c}
                scope="col"
                className="border-b border-navy py-3 pr-6 font-medium text-slate-strong"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th
                    key={cell}
                    scope="row"
                    className="border-b border-line py-3 pr-6 align-top font-medium text-navy"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={`${row[0]}-${i}`}
                    className="border-b border-line py-3 pr-6 align-top"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
