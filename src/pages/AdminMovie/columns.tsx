import {Badge} from "@/components/ui/badge";
import {rupiahFormat} from "@/lib/utils";
import type {Movie} from "@/services/movie/movie.type";
import type {ColumnDef} from "@tanstack/react-table";
import ActionColumn from "./ActionColumn";

export const columns: ColumnDef<Movie>[] = [
  {
    accessorKey: "title",
    header: "Movie Detail",
    cell: ({row}) => {
      const movie = row.original;

      return (
        <div className="inline-flex items-center gap-4">
          <img
            src={movie.thumbnailUrl}
            alt={movie.title}
            className="w-[50px] rounded"
          />

          <div className="space-y-3">
            <div>
              <h4 className="font-semibold">{movie.title}</h4>
              <p className="text-sm text-muted-foreground w-64 whitespace-normal break-words">
                {movie.description}
              </p>
            </div>

            {movie.bonus && <p className="text-sm">Bonus: {movie.bonus}</p>}

            <Badge variant={movie.available ? "default" : "destructive"}>
              {movie.available ? "Live Now" : "Coming Soon"}
            </Badge>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({row}) => rupiahFormat(row.original.price),
  },
  {
    accessorKey: "genre",
    header: "Genre",
    cell: ({row}) => {
      const genre = row.original.genre;
      return <Badge variant="secondary">{genre?.name ?? "No Genre"}</Badge>;
    },
  },
  {
    accessorKey: "theaters",
    header: "Theaters",
    cell: ({row}) => {
      const theaters = row.original.theaters ?? [];

      return (
        <div className="flex flex-col items-center gap-2">
          {theaters.length > 0 ? (
            theaters.map((item) => (
              <Badge variant="outline" key={item._id}>
                {item.name}
              </Badge>
            ))
          ) : (
            <span className="text-sm text-muted-foreground">No Theaters</span>
          )}
        </div>
      );
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({row}) => {
      const movie = row.original;
      return <ActionColumn id={movie._id} />;
    },
  },
];
