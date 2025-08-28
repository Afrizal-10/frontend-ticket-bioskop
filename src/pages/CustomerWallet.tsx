import ButtomBar from "@/components/ButtomBar";
import {cn, getSession, rupiahFormat} from "@/lib/utils";
import {getBalance} from "@/services/global/global.service";
import {getWalletTransactions} from "@/services/wallet/wallet.service";
import {useQuery} from "@tanstack/react-query";
import {Link} from "react-router-dom";

export default function CustomerWallet() {
  const auth = getSession();
  const {data, isLoading} = useQuery({
    queryKey: ["get-balance"],
    queryFn: () => getBalance(),
  });

  const transaction = useQuery({
    queryKey: ["get-transaction"],
    queryFn: () => getWalletTransactions(),
  });
  return (
    <div
      id="Content-Container"
      className="relative flex flex-col w-full max-w-[640px] min-h-screen mx-auto bg-[linear-gradient(90deg,_#000000_40.82%,_#0E0E24_99.88%)] overflow-x-hidden text-white"
    >
      <div className="flex items-center justify-between px-5 mt-[60px]">
        <h1 className="font-bold text-[26px] leading-[39px]">My Wallet</h1>
        <Link
          to="/wallets/topup"
          className="rounded-full p-[12px_18px] bg-white font-bold text-premiere-black"
        >
          Top Up
        </Link>
      </div>
      <section
        id="Wallet"
        className="flex flex-col items-center gap-3 px-5 mt-5"
      >
        <div className="relative flex flex-col w-full max-w-[353px] rounded-[30px] bg-white/10 overflow-hidden">
          <img
            src="/assets/images/backgrounds/wallet-lines.svg"
            className="absolute w-full h-full object-cover"
            alt=""
          />
          <img
            src="/assets/images/logos/wallet.svg"
            className=" relativeflex shrink-0 w-[51px] mt-6 mx-6"
            alt=""
          />
          {!isLoading && (
            <p className="relative font-bold text-4xl leading-[54px] mt-[18px] mx-6">
              {rupiahFormat(data?.data?.balance ?? 0)}
            </p>
          )}
          <div className="flex items-center justify-between p-[10px_14px] pl-6 bg-white/20 backdrop-blur-3xl mt-[21px]">
            <div className="flex flex-col gap-[2px]">
              <p className="text-xs leading-[18px]">Name</p>
              <p className="font-semibold text-sm">{auth?.name}</p>
            </div>
            <div className="flex flex-col gap-[2px]">
              <p className="text-xs leading-[18px]">Expired At</p>
              <p className="font-semibold text-sm">02/30</p>
            </div>
            <div className="flex flex-col gap-[2px]">
              <p className="text-xs leading-[18px]">Branch</p>
              <p className="font-semibold text-sm">HQ</p>
            </div>
          </div>
        </div>
      </section>
      <section className="flex flex-col gap-4 mt-5 px-5">
        <h2 className="font-semibold">Latest Transactions</h2>
        {transaction?.data?.data?.map((item) => (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-[14px]">
              <div className="w-[100px] h-20 flex shrink-0 rounded-2xl bg-white/10 overflow-hidden">
                <img
                  src="/assets/images/icons/cards.svg"
                  className="w-8 h-8 m-auto"
                  alt=""
                />
              </div>
              <div className="flex flex-col gap-[6px]">
                <h3 className="font-semibold line-clamp-2">Topup Wallet</h3>
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/images/icons/note-favorite.svg"
                    className="w-[18px] h-[18px] flex shrink-0"
                    alt="icon"
                  />
                  <p className="text-sm text-premiere-green">
                    {rupiahFormat(item?.price)}
                  </p>
                </div>
              </div>
            </div>
            <p
              className={cn(
                "w-fit rounded-full p-[4px_6px] bg-premiere-light-red text-premiere-red font-semibold text-[10px] leading-[15px]",
                item.status === "failed"
                  ? "bg-premiere-light-red text-premiere-red"
                  : "",
                item.status === "pending"
                  ? "bg-yellow-200 text-yellow-400"
                  : "",
                item.status === "success" ? "bg-green-300 text-green-500" : ""
              )}
            >
              {item?.status}
            </p>
          </div>
        ))}
      </section>
      <ButtomBar activeLink="wallet" />
    </div>
  );
}
