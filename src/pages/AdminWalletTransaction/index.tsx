import TitleHeading from "@/components/TitleHeading";
import {DataTable} from "@/components/ui/data-table";
import {columns} from "./columns";
import type {WalletTransaction} from "@/services/customer/customer.type";
import {useLoaderData} from "react-router-dom";

export default function AdminWalletTransactions() {
  const transactions = useLoaderData() as WalletTransaction[];
  return (
    <>
      <TitleHeading title="List Wallet Transaction" />
      <div>
        <DataTable columns={columns} data={transactions} />
      </div>
    </>
  );
}
