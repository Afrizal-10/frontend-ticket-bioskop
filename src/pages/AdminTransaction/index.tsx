import TitleHeading from "@/components/TitleHeading";
import {DataTable} from "@/components/ui/data-table";
import {columns} from "./columns";
import type {Transaction} from "@/services/customer/customer.type";
// import type {User} from "@/services/customer/customer.type";
import {useLoaderData} from "react-router-dom";

export default function AdminTransactions() {
  const transactions = useLoaderData() as Transaction[];
  return (
    <>
      <TitleHeading title="List Transaction" />
      <div>
        <DataTable columns={columns} data={transactions} />
      </div>
    </>
  );
}
