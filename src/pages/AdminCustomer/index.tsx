import TitleHeading from "@/components/TitleHeading";
import {DataTable} from "@/components/ui/data-table";
import {columns} from "./columns";
import type {User} from "@/services/customer/customer.type";
import {useLoaderData} from "react-router-dom";

export default function AdminCustomer() {
  const customers = useLoaderData() as User[];
  return (
    <>
      <TitleHeading title="List Customer" />
      <div>
        <DataTable columns={columns} data={customers} />
      </div>
    </>
  );
}
