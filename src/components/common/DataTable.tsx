import { useState } from "react";
import {
  DataTable,
  DataTableSortStatus,
  DataTableColumn,
} from "mantine-datatable";
import { Paper, TextInput, Group } from "@mantine/core";
import { Button } from "../ui/button";

type CommonTableProps<T extends Record<string, unknown>> = {
  records: T[];
  columns: DataTableColumn<T>[];
  // loading?: boolean;
  searchKeys?: (keyof T)[];
  onRowClick?: (record: T) => void;
  recordLabel?: string;
  button?: string;
  onAddClick?: () => void;
  page?: number;
  onPageChange?: (page: number) => void;
  pageSize?: number;
  onPageSizeChange?: (size: number) => void;
  totalRecords?: number;
};

function CommonDataTable<T extends Record<string, unknown>>({
  records,
  columns,
  // loading = false,
  searchKeys = [],
  onRowClick,
  recordLabel = "records",
  button,
  onAddClick,
  page = 1,
  onPageChange,
  pageSize = 10,
  onPageSizeChange,
  totalRecords,
}: CommonTableProps<T>) {
  const [search, setSearch] = useState("");

  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<T>>({
    columnAccessor: columns[0]?.accessor as keyof T,
    direction: "desc",
  });

  // search filtering
  const filtered = records.filter((item) =>
    searchKeys.length === 0
      ? true
      : searchKeys.some((key) => {
          const value = item[key];

          // Handle array of objects (like categories)
          if (Array.isArray(value)) {
            return value.some((v) => {
              if (typeof v === "object" && v !== null) {
                // Search in all properties of the object
                return Object.values(v).some((propValue) =>
                  String(propValue ?? "")
                    .toLowerCase()
                    .includes(search.toLowerCase()),
                );
              }
              return String(v ?? "")
                .toLowerCase()
                .includes(search.toLowerCase());
            });
          }

          // Handle regular string/number values
          return String(value ?? "")
            .toLowerCase()
            .includes(search.toLowerCase());
        }),
  );
  // sorting
  const sorted = [...filtered].sort((a, b) => {
    const aValue = a[sortStatus.columnAccessor];
    const bValue = b[sortStatus.columnAccessor];

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortStatus.direction === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortStatus.direction === "asc" ? aValue - bValue : bValue - aValue;
    }

    return 0;
  });

  const from = (page - 1) * pageSize;
  const paginated = sorted.slice(from, from + pageSize);

  return (
    <Paper radius="md" className="w-full">
      <Group justify="space-between" mb="md">
        <p className="font-zeroLight">
          Total {recordLabel}: {totalRecords ?? filtered.length}
        </p>
        <div className="flex space-x-2">
          <TextInput
            placeholder={
              searchKeys?.length > 0
                ? `Search by ${searchKeys.join(" & ")}`
                : "Search..."
            }
            value={search}
            onChange={(e) => {
              setSearch(e.currentTarget.value);
              onPageChange?.(1);
            }}
            className="w-70"
            classNames={{
              input: "[&:focus]:!border-black",
            }}
          />
          {button && (
            <Button
              onClick={onAddClick}
              className="rounded-sm cursor-pointer text-sm font-zeroLight"
            >
              {button}
            </Button>
          )}
        </div>
      </Group>

      {/* {loading ? (
        <Loader />
      ) : ( */}
      <DataTable<T>
        classNames={{
          header: "[&_th]:!bg-black [&_th]:!text-white [&_th]:hover:!bg-black",
          pagination: `
      [&_.mantine-Pagination-control[aria-current='page']]:!bg-black 
      [&_.mantine-Pagination-control[aria-current='page']]:!text-white 
      [&_.mantine-Pagination-control[aria-current='page']]:!border-black
      [&_.mantine-Pagination-control:hover]:!bg-black
      [&_.mantine-Pagination-control:hover]:!text-white
    `,
        }}
        records={totalRecords ? records : paginated}
        totalRecords={totalRecords ?? filtered.length}
        columns={columns}
        onRowClick={({ record }) => onRowClick?.(record)}
        recordsPerPage={pageSize}
        page={page}
        onPageChange={(newPage) => onPageChange?.(newPage)}
        recordsPerPageOptions={[5, 10, 20]}
        onRecordsPerPageChange={(newSize) => {
          onPageSizeChange?.(newSize);
          onPageChange?.(1);
        }}
        sortStatus={sortStatus}
        onSortStatusChange={setSortStatus}
        minHeight={400}
      />
      {/* )} */}
    </Paper>
  );
}

export default CommonDataTable;
