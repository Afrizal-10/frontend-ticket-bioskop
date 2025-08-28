import {cn, LOCATION_OPTIONS} from "@/lib/utils";
import {setFillter} from "@/redux/features/fillter/fillterSlice";
import {useAppDispatch, useAppSelector} from "@/redux/hooks";
import type {Genre} from "@/services/genre/genre.type";
import {
  fillterSchema,
  type FillterValues,
} from "@/services/global/global.service";
import type {Theater} from "@/services/theater/theater.type";
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import {useLoaderData, useNavigate, useParams} from "react-router-dom";

interface SheetFillterProps {
  onCancel: () => void;
  show: boolean;
}
export type LoaderData = {
  genres: Pick<Genre, "_id" | "name">[];
  theaters: Theater[];
};

export default function SheetFillter({onCancel, show}: SheetFillterProps) {
  const {genreId} = useParams();
  const {genres, theaters} = useLoaderData() as LoaderData;
  const fillter = useAppSelector((state) => state.fillter.data);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const {register, handleSubmit} = useForm<FillterValues>({
    resolver: zodResolver(fillterSchema),
    defaultValues: {
      city: fillter?.city,
      genre: genreId,
      theaters: fillter?.theater ?? [],
      availbility: "1",
    },
  });

  const onSubmit = (val: FillterValues) => {
    console.log(val);
    dispatch(
      setFillter({
        data: {
          avaibility: val.availbility === "1" ? true : false,
          city: val.city ?? undefined,
          // genre: val.genre ?? undefined,
          theater: val.theaters ?? undefined,
        },
      })
    );
    onCancel();
    const body = document.getElementsByTagName("body")[0];
    body.classList.toggle("overflow-hidden");

    navigate(`/browse/${val.genre}`);
  };

  return (
    <div
      className={cn(
        "fixed top-0 flex h-screen w-full max-w-[640px] bg-black/70 z-50 transition-all duration-300",
        show ? "left-0" : "left-full"
      )}
    >
      {/* Overlay klik luar untuk close */}
      <button
        type="button"
        onClick={() => {
          onCancel();
          document.body.style.overflow = "auto"; // ✅ balikin scroll
        }}
        className="w-full h-full"
      />

      {/* Sidebar filter */}
      <div
        id="Filter-Sidebar"
        className="flex flex-col w-full h-full max-w-[320px] shrink-0 bg-white overflow-y-scroll shadow-xl transition-transform duration-500"
      >
        {/* Header */}
        <div className="relative flex items-center justify-between px-5 mt-[60px]">
          <button
            type="button"
            onClick={() => {
              onCancel();
              document.body.style.overflow = "auto";
            }}
            className="w-12 h-12 flex shrink-0 items-center justify-center bg-[#0101011A] backdrop-blur-md rounded-full"
          >
            <img
              src="/assets/images/icons/arrow-left.svg"
              className="w-[22px] h-[22px] flex shrink-0 invert"
              alt="Back"
            />
          </button>
          <p className="text-center mx-auto font-semibold text-sm text-premiere-black">
            Filter Movies
          </p>
          <div className="dummy-button w-12" />
        </div>

        {/* Form Filter */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-[30px] px-5 mt-[30px] mb-[110px]"
        >
          {/* Genre */}
          <div className="flex flex-col gap-3">
            <p className="font-semibold text-premiere-black">Genre</p>
            {genres.map((item) => (
              <label key={item._id} className="flex items-center gap-[10px]">
                <input
                  type="radio"
                  value={item._id}
                  className="w-6 h-6 rounded-full appearance-none checked:border-4 checked:border-white checked:bg-premiere-purple ring-1 ring-premiere-purple transition-all duration-300"
                  {...register("genre")}
                />
                <p className="font-semibold text-premiere-black">{item.name}</p>
              </label>
            ))}
          </div>

          {/* City */}
          <div className="flex flex-col gap-3">
            <p className="font-semibold text-premiere-black">City</p>
            {LOCATION_OPTIONS.map((item, i) => (
              <label
                key={`${item + i}`}
                className="flex items-center gap-[10px]"
              >
                <input
                  type="radio"
                  value={item}
                  className="w-6 h-6 rounded-full appearance-none checked:border-4 checked:border-white checked:bg-premiere-purple ring-1 ring-premiere-purple transition-all duration-300"
                  {...register("city")}
                />
                <p className="font-semibold text-premiere-black">{item}</p>
              </label>
            ))}
          </div>

          {/* Theater */}
          <div className="flex flex-col gap-3">
            <p className="font-semibold text-premiere-black">Theater</p>
            {theaters.map((item) => (
              <label key={item._id} className="flex items-center gap-[10px]">
                <input
                  type="checkbox"
                  value={item._id}
                  className="w-6 h-6 rounded-lg appearance-none checked:border-4 checked:border-white checked:bg-premiere-purple ring-1 ring-premiere-purple transition-all duration-300"
                  {...register("theaters")}
                />
                <p className="font-semibold text-premiere-black">{item.name}</p>
              </label>
            ))}
          </div>

          {/* Availability */}
          <div className="flex flex-col gap-3">
            <p className="font-semibold text-premiere-black">Availability</p>
            <label className="flex items-center gap-[10px]">
              <input
                type="radio"
                value={"1"}
                className="w-6 h-6 rounded-full appearance-none checked:border-4 checked:border-white checked:bg-premiere-purple ring-1 ring-premiere-purple transition-all duration-300"
                {...register("availbility")}
              />
              <p className="font-semibold text-premiere-black">Available Now</p>
            </label>
            <label className="flex items-center gap-[10px]">
              <input
                type="radio"
                value={"0"}
                className="w-6 h-6 rounded-full appearance-none checked:border-4 checked:border-white checked:bg-premiere-purple ring-1 ring-premiere-purple transition-all duration-300"
                {...register("availbility")}
              />
              <p className="font-semibold text-premiere-black">Coming Soon</p>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-full p-[12px_18px] bg-[#5236FF] text-white font-bold text-center"
          >
            Show Movies
          </button>
        </form>
      </div>
    </div>
  );
}
