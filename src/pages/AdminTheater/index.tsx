import {DataTable} from "@/components/ui/data-table";
import {columns} from "./columns";
import {Button} from "@/components/ui/button";
import {Link, useLoaderData} from "react-router-dom";
import {Plus} from "lucide-react";
import TitleHeading from "@/components/TitleHeading";
import type {Theater} from "@/services/theater/theater.type";

export default function AdminTheater() {
  const theaters = useLoaderData() as Theater[];

  //   console.log(genres);

  return (
    <>
      <TitleHeading title="List Theater" />
      <div>
        <Button asChild className="mb-3">
          <Link to="/admin/theaters/create">
            <Plus calcMode="w-4 h-4 mr-2" />
            Add Data
          </Link>
        </Button>
        <DataTable columns={columns} data={theaters} />
      </div>
    </>
  );
}
