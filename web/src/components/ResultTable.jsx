
export default function ResultTable({ result }) {
  // Handle empty results
  if (!Array.isArray(result) || result.length === 0) {
    return (
      <div className="empty-output">
        Query ran successfully but returned no rows.
      </div>
    );
  }

  return (
    <div className="table-wrap">
      {result.map((table, index) => {
        // Validate table structure
        if (!table?.columns || !table?.values) {
          return null;
        }

        return (
          <table key={index}>
            <thead>
              <tr>
                {table.columns.map((column, columnIndex) => (
                  <th key={columnIndex}>{column}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {table.values.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((value, valueIndex) => (
                    <td key={valueIndex}>
                      {value === null ? (
                        <span className="null-value">NULL</span>
                      ) : value === undefined ? (
                        <span className="null-value">NULL</span>
                      ) : (
                        String(value)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        );
      })}
    </div>
  );
}
