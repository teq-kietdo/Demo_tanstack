import { useMemo, useRef, useState } from "react";
import { IMovieTrendingResult } from "../interfaces/ITvSeries";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { randomCars, randomCarsJSON } from "../constants/virtual";
import { useVirtualizer } from "@tanstack/react-virtual";

type ICar = {
  color: string;
  make: string;
  model: string;
  year: number;
};
interface TData {
  data: ICar[];
}

const VirtualTable = () => {
  const [data, setData] = useState(randomCars);

  const columns = useMemo<ColumnDef<ICar, any>[]>(
    () => [
      {
        accessorKey: "color",
        header: "Color",
        size: 300,
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "make",
        header: "make",
        size: 300,
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "model",
        header: "model",
        size: 300,
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "year",
        header: "year",
        size: 300,
        cell: (info) => info.getValue(),
      },
    ],
    []
  );
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // The virtualizer needs to know the scrollable container element
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const { rows } = table.getRowModel();
  const visibleColumns = table.getVisibleLeafColumns();

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => 52, //estimate row height for accurate scrollbar dragging
    getScrollElement: () => tableContainerRef.current,
    //measure dynamic row height, except in firefox because it measures table border height incorrectly
    measureElement:
      typeof window !== "undefined" &&
      navigator.userAgent.indexOf("Firefox") === -1
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
    overscan: 5,
  });

  //we are using a slightly different virtualization strategy for columns (compared to virtual rows) in order to support dynamic row heights
  const columnVirtualizer = useVirtualizer({
    count: visibleColumns.length,
    estimateSize: (index) => visibleColumns[index].getSize(), //estimate width of each column for accurate scrollbar dragging
    getScrollElement: () => tableContainerRef.current,
    horizontal: true,
    overscan: 3, //how many columns to render on each side off screen each way (adjust this for performance)
  });

  const virtualColumns = columnVirtualizer.getVirtualItems();
  const virtualRows = rowVirtualizer.getVirtualItems();

  return (
    <div
      ref={tableContainerRef}
      style={{
        overflow: "auto", //our scrollable table container
        position: "relative", //needed for sticky header
        height: "800px", //should be a fixed height
      }}
    >
      <table
        className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400"
        style={{
          position: "relative",
          margin: "0 auto",
        }}
      >
        <thead
          style={{
            position: "sticky",
            top: 0,
            zIndex: 1,
          }}
          className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"
        >
          {table.getHeaderGroups().map((headerGroup) => (
            <tr style={{ display: "flex", width: "100%" }} key={headerGroup.id}>
              {virtualColumns.map((vc) => {
                const header = headerGroup.headers[vc.index];
                return (
                  <th
                    key={header.id}
                    className="px-6 py-3 text-ellipsis"
                    style={{
                      display: "flex",
                      width: header.getSize(),
                    }}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                );
              })}
              {/* {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )} */}
            </tr>
          ))}
        </thead>
        <tbody
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`, //tells scrollbar how big the table is
            position: "relative", //needed for absolute positioning of rows
          }}
        >
          {virtualRows.map((virtualRow) => {
            const row = rows[virtualRow.index];
            const visibleCells = row.getVisibleCells();
            return (
              <tr
                key={row.id}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 w-full"
                data-index={virtualRow.index} //needed for dynamic row height measurement
                ref={(node) => rowVirtualizer.measureElement(node)} //measure dynamic row height
                style={{
                  display: "flex",
                  position: "absolute",
                  transform: `translateY(${virtualRow.start}px)`, //this should always be a `style` as it changes on scroll
                  width: "100%",
                }}
              >
                {virtualColumns.map((vc) => {
                  const cell = visibleCells[vc.index];
                  return (
                    <th
                      key={cell.id}
                      scope="row"
                      style={{
                        display: "flex",
                        width: cell.column.getSize(),
                      }}
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white text-ellipsis"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </th>
                  );
                })}
              </tr>
            );
          })}
          {/* {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 max-w-[900px] w-full"
            >
              {row.getVisibleCells().map((cell) => (
                <th
                  key={cell.id}
                  scope="row"
                  className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white text-ellipsis"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </th>
              ))}
            </tr>
          ))} */}
        </tbody>
      </table>
    </div>
  );
};

export default VirtualTable;
