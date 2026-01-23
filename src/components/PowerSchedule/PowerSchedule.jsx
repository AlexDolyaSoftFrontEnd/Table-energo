// useState — для хранения данных таблицы

import { useState } from "react";

// ===============================
// TanStack Table
// ===============================

// useReactTable — инициализация таблицы
// getCoreRowModel — базовая модель строк
// flexRender — корректный рендер JSX / текста

import {
  useReactTable,
  getCoreRowModel,
  flexRender
} from "@tanstack/react-table";

// Компонент иконок
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Иконки состояний электричества
import {
  faBolt,           // кратковременное включение
  faBoltLightning,  // отключение на 30 минут
  faBan             // полное отключение
} from "@fortawesome/free-solid-svg-icons";

// Модульные стили с БЭМ
import styles from "./PowerSchedule.module.css";

// Локальный JSON с графиком отключений ДТЕК (группа 3.1)
import scheduleData from "./dtek-group-3-1.json";

/* =====================================================
   Сопоставление статуса и иконки
===================================================== */

// on      — электричество есть
// off     — полное отключение
// off30   — отключение на 30 минут
// off30b  — кратковременное включение

const STATUS_ICON = {
  on: null,
  off: faBan,
  off30: faBoltLightning,
  off30b: faBolt
};


// Колонки описаны вручную для полного контроля структуры

const columns = [

  // Первая колонка — подпись строки (день недели)
  
  { header: "Часові\nпроміжки", accessorKey: "label" },
  { header: "00-01", cell: ({ row }) => renderCell(row, 0) },
  { header: "01-02", cell: ({ row }) => renderCell(row, 1) },
  { header: "02-03", cell: ({ row }) => renderCell(row, 2) },
  { header: "03-04", cell: ({ row }) => renderCell(row, 3) },
  { header: "04-05", cell: ({ row }) => renderCell(row, 4) },
  { header: "05-06", cell: ({ row }) => renderCell(row, 5) },
  { header: "06-07", cell: ({ row }) => renderCell(row, 6) },
  { header: "07-08", cell: ({ row }) => renderCell(row, 7) },
  { header: "08-09", cell: ({ row }) => renderCell(row, 8) },
  { header: "09-10", cell: ({ row }) => renderCell(row, 9) },
  { header: "10-11", cell: ({ row }) => renderCell(row, 10) },
  { header: "11-12", cell: ({ row }) => renderCell(row, 11) },
  { header: "12-13", cell: ({ row }) => renderCell(row, 12) },
  { header: "13-14", cell: ({ row }) => renderCell(row, 13) },
  { header: "14-15", cell: ({ row }) => renderCell(row, 14) },
  { header: "15-16", cell: ({ row }) => renderCell(row, 15) },
  { header: "16-17", cell: ({ row }) => renderCell(row, 16) },
  { header: "17-18", cell: ({ row }) => renderCell(row, 17) },
  { header: "18-19", cell: ({ row }) => renderCell(row, 18) },
  { header: "19-20", cell: ({ row }) => renderCell(row, 19) },
  { header: "20-21", cell: ({ row }) => renderCell(row, 20) },
  { header: "21-22", cell: ({ row }) => renderCell(row, 21) },
  { header: "22-23", cell: ({ row }) => renderCell(row, 22) },
  { header: "23-24", cell: ({ row }) => renderCell(row, 23) }
];

/* =====================================================
   Рендер одной ячейки
===================================================== */

// Функция отображает:
// - статус часа
// - соответствующую иконку
// - css-класс по БЭМ

function renderCell(row, index) {
  // Получаем статус текущего часа
  const status = row.original.hours[index];

  // Подбираем иконку по статусу
  const icon = STATUS_ICON[status];

  return (
    <div className={`${styles.cell} ${styles[`cell--${status}`]}`}>
      {/* Иконка отображается только если она есть */}
      {icon && <FontAwesomeIcon icon={icon} />}
    </div>
  );
}

/* =====================================================
   Основной компонент
===================================================== */

export function PowerSchedule() {

  // Состояние инициализируется локальными данными

  const [rows] = useState(scheduleData);

  // Создаем экземпляр таблицы

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <section className={styles.schedule}>

      {/* Заголовок графика */}

      <h2 className={styles.schedule__title}>
        Графік відключень • ДТЕК • Група 3.1
      </h2>

      <div className={styles.schedule__wrapper}>
        <table className={styles.table}>
          <thead>
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id}>
                {hg.headers.map((header, i) => (
                  <th
                    key={header.id}

                    // Первая колонка — подпись строк

                    className={i === 0 ? styles.headLabel : styles.headHour}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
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

                    // Первая ячейка — название дня

                    className={i === 0 ? styles.rowLabel : styles.cellWrapper}
                  >
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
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
