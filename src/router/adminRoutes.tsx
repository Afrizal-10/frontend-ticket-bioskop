import {redirect, type RouteObject} from "react-router-dom";
import AdminLoginPage from "../pages/AdminLoginPage";
import AdminOverview from "@/pages/AdminOverview";
import {getSession} from "@/lib/utils";
import AdminLayout from "@/components/AdminLayout";
import AdminGenre from "@/pages/AdminGenre";
import {getDetailGenre, getGenres} from "@/services/genre/genre.service";
import AdminGenreForm from "@/pages/AdminGenre/form";
import AdminTheater from "@/pages/AdminTheater";
import {
  getDetailTheater,
  getTheaters,
} from "@/services/theater/theater.service";
import AdminTheaterForm from "@/pages/AdminTheater/form";
import AdminMovie from "@/pages/AdminMovie";
import {getDetailMovie, getMovies} from "@/services/movie/movie.service";
import AdminMovieForm from "@/pages/AdminMovie/form";
import AdminCustomer from "@/pages/AdminCustomer";
import {
  getCustomers,
  getTransactions,
  getWalletTransactions,
} from "@/services/customer/customer.service";
import AdminTransactions from "@/pages/AdminTransaction";
import AdminWalletTransactions from "@/pages/AdminWalletTransaction";

const adminRoutes: RouteObject[] = [
  {
    path: "/admin/login",
    element: <AdminLoginPage />,
  },
  {
    path: "/admin*",
    element: <AdminLayout />,
    loader: () => {
      const user = getSession();

      console.log(user);

      // kalau belum login
      if (!user) {
        return redirect("/admin/login");
      }

      // kalau role bukan admin, jangan kasih masuk
      if (user.role !== "admin") {
        return redirect("/");
      }
      return user;
    },
    children: [
      {
        index: true,
        element: <AdminOverview />,
      },
      {
        path: "genres",
        loader: async () => {
          const genres = await getGenres();

          return genres.data;
        },
        element: <AdminGenre />,
      },
      {
        path: "genres/create",
        element: <AdminGenreForm />,
      },
      {
        path: "genres/edit/:id",
        loader: async ({params}) => {
          if (!params?.id) {
            return redirect("/admin/genres");
          }
          const detail = await getDetailGenre(params.id);
          return detail.data;
        },
        element: <AdminGenreForm />,
      },
      {
        path: "theaters",
        loader: async () => {
          const theaters = await getTheaters();

          return theaters.data;
        },
        element: <AdminTheater />,
      },
      {
        path: "theaters/create",
        element: <AdminTheaterForm />,
      },
      {
        path: "theaters/edit/:id",
        loader: async ({params}) => {
          if (!params?.id) {
            return redirect("/admin/theaters");
          }
          const detail = await getDetailTheater(params.id);
          return detail.data;
        },
        element: <AdminTheaterForm />,
      },
      {
        path: "movies",
        loader: async () => {
          const movies = await getMovies();

          return movies.data;
        },
        element: <AdminMovie />,
      },
      {
        path: "movies/create",
        loader: async () => {
          const genres = await getGenres();
          const theaters = await getTheaters();

          return {
            genres: genres.data,
            theaters: theaters.data,
            detail: null,
          };
        },
        element: <AdminMovieForm />,
      },
      {
        path: "movies/edit/:id",
        loader: async ({params}) => {
          if (!params?.id) {
            return redirect("/admin/movies");
          }
          const genres = await getGenres();
          const theaters = await getTheaters();
          const detail = await getDetailMovie(params.id);

          return {
            genres: genres.data,
            theaters: theaters.data,
            detail: detail.data,
          };
        },
        element: <AdminMovieForm />,
      },
      {
        path: "customers",
        loader: async () => {
          const customers = await getCustomers();

          return customers.data;
        },
        element: <AdminCustomer />,
      },
      {
        path: "transactions",
        loader: async () => {
          const transactions = await getTransactions();

          return transactions.data;
        },
        element: <AdminTransactions />,
      },
      {
        path: "wallet-transactions",
        loader: async () => {
          const transactions = await getWalletTransactions();

          return transactions.data;
        },
        element: <AdminWalletTransactions />,
      },
    ],
  },
];

export default adminRoutes;
