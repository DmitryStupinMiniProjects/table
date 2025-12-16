import {useMemo} from "react";

export default function BaseTable(props) {
  const {
    rows,
    header,
    filters,
    renderCell = {},
    renderHeader = {}
  } = props

  const filteredRows = useMemo(() => {
    return rows.filter(row =>
      Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        return String(row[key]).toLowerCase().includes(value.toLowerCase());
      })
    );
  }, [rows, filters]);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-50">
          <tr>
            {Object.entries(header).map(([key, title]) => (
              <th
                key={key}
                className="px-4 py-2 text-left text-sm font-medium text-gray-700"
              >
                {renderHeader[key]
                  ? renderHeader[key]({key})
                  : title}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y">
          {filteredRows.map((row, i) => (
            <tr
              key={i}
              className="hover:bg-gray-100"
            >
              {Object.keys(header).map(key => (
                <td
                  key={key}
                  className="px-4 py-2 text-sm"
                >
                  {renderCell[key]
                    ? renderCell[key]({value: row[key], row})
                    : row[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
