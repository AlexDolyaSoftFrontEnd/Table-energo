import {
    useReactTable,
    getCoreRowModel,
    flexRender
  } from "@tanstack/react-table";
  
  import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
  import {
    faBolt,
    faBoltLightning,
    faBan
  } from "@fortawesome/free-solid-svg-icons";
  
  import styles from "./PowerSchedule.module.css";
  
  const HOURS = Array.from({ length: 24 }, (_, i) =>
    `${String(i).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`
  );
  
  const STATUS_ICON = {
    on: null,
    off: faBan,
    off30: faBoltLightning,
    off30b: faBolt
  };
  
  export function PowerSchedule({ title, rows }) {
    const columns = [
      {
        header: "Часові\nпроміжки",
        accessorKey: "label"
      },
      ...HOURS.map((hour, index) => ({
        header: hour,
        cell: ({ row }) => {
          const status = row.original.hours[index];
          const icon = STATUS_ICON[status];
  
          return (
            <div className={`${styles.cell} ${styles[`cell--${status}`]}`}>
              {icon && <FontAwesomeIcon icon={icon} />}
            </div>
          );
        }
      }))
    ];
  
    const table = useReactTable({
      data: rows,
      columns,
      getCoreRowModel: getCoreRowModel()
    });
  
    return (
      <section className={styles.schedule}>
        <h2 className={styles.schedule__title}>{title}</h2>
  
        <div className={styles.schedule__wrapper}>
          <table className={styles.table}>
            <thead>
              {table.getHeaderGroups().map(hg => (
                <tr key={hg.id}>
                  {hg.headers.map(header => (
                    <th
                      key={header.id}
                      className={header.index === 0 ? styles.headLabel : styles.headHour}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
  
            <tbody>
              {table.getRowModel().rows.map(row => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell, i) => (
                    <td
                      key={cell.id}
                      className={i === 0 ? styles.rowLabel : styles.cellWrapper}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }
  