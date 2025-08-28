import {Badge} from "@/components/ui/badge";
import {dateFormat, rupiahFormat} from "@/lib/utils";
import type {Transaction} from "@/services/customer/customer.type";
import type {ColumnDef} from "@tanstack/react-table";

export const columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "createdAt",
    header: "Transaction Date",
    cell: ({row}) => dateFormat(row.original.createdAt),
  },
  {
    accessorKey: "subtotal",
    header: "Subtotal",
    cell: ({row}) => rupiahFormat(row.original.subtotal),
  },
  {
    accessorKey: "bokingFree",
    header: "BookingFee",
    cell: ({row}) => rupiahFormat(row.original.bookingFree),
  },
  {
    accessorKey: "tax",
    header: "Tax",
    cell: ({row}) => rupiahFormat(row.original.tax),
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: ({row}) => rupiahFormat(row.original.total),
  },
  {
    accessorKey: "movie",
    header: "Movie",
    cell: ({row}) => {
      const t = row.original;

      return (
        <div>
          <h3 className="mb-2">{t.movie ? t.movie.title : "No Movie"}</h3>
          <Badge variant="secondary">
            {t.theater ? t.theater.name : "No Theater"}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "user",
    header: "Customer",
    cell: ({row}) => (row.original.user ? row.original.user.name : "Unknown"),
  },
];
