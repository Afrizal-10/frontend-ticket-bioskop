import {cn} from "@/lib/utils";
import {
  signUpSchema,
  sigUp,
  type RegisterValues,
} from "@/services/auth/auth.service";
import {zodResolver} from "@hookform/resolvers/zod";
import {useMutation} from "@tanstack/react-query";
import {useRef, useState, useEffect} from "react";
import {useForm} from "react-hook-form";
import {Link, useNavigate} from "react-router-dom";

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Halaman untuk mendaftar akun baru.
 *
 * Komponen ini membungkus form yang berisi input untuk nama, email, password, dan foto.
 * Komponen ini juga menampilkan tombol untuk mendaftar dan melakukan redirect ke halaman
 * sign-in setelah mendaftar berhasil.
 *
 * @returns {JSX.Element} Komponen untuk halaman sign up.
 */
/*******  90710ca8-37e3-4763-b02a-3432366d787a  *******/
export default function CustomerSignUp() {
  const {
    register,
    handleSubmit,
    formState: {errors},
    watch,
    setValue,
  } = useForm<RegisterValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();

  const {isPending, mutateAsync} = useMutation({
    mutationFn: (data: FormData) => sigUp(data),
  });

  const inputRef = useRef<HTMLInputElement>(null);
  const photo = watch("photo");
  const [preview, setPreview] = useState<string | null>(null);

  // generate objectURL untuk preview dan cleanup
  useEffect(() => {
    if (photo instanceof File) {
      const objectUrl = URL.createObjectURL(photo);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
    setPreview(null);
  }, [photo]);

  const onSubmit = async (val: RegisterValues) => {
    try {
      const formData = new FormData();

      formData.append("name", val.name);
      formData.append("email", val.email);
      formData.append("password", val.password);
      formData.append("photo", val.photo);

      await mutateAsync(formData);
      navigate("/sign-in");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      id="Content-Container"
      className="relative flex flex-col w-full max-w-[640px] min-h-screen mx-auto bg-[linear-gradient(179.86deg,_#000000_40.82%,_#0E0E24_99.88%)] overflow-x-hidden text-white"
    >
      <div id="Background" className="absolute top-0 w-full h-[480px]">
        <div className="absolute w-full h-full top-0 bg-[linear-gradient(359.16deg,_#000000_6.6%,_rgba(14,14,36,0)_99.33%)]" />
        <img
          src="assets/images/backgrounds/signup.png"
          className="w-full h-full object-cover"
          alt="background"
        />
      </div>
      <img
        src="assets/images/logos/logo.svg"
        className="relative flex max-w-[188px] mx-auto mt-[60px]"
        alt="logo"
      />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative flex flex-col gap-[30px] px-5 py-[60px] my-auto"
      >
        <h1 className="font-bold text-[26px] leading-[39px]">Sign Up</h1>
        <div className="flex flex-col gap-4">
          {/* Avatar Upload */}
          <div className="flex items-center gap-5">
            <label className="relative flex w-[100px] h-[100px] shrink-0 rounded-full overflow-hidden bg-[#FFFFFF33] backdrop-blur-sm">
              {/* Tombol Add Photo muncul hanya kalau belum ada photo */}
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                id="Text-Label"
                className={cn(
                  "w-full h-full flex items-center justify-center text-center font-semibold",
                  preview ? "hidden" : "block"
                )}
              >
                Add <br />
                Photo
              </button>

              {/* Preview muncul kalau ada photo */}
              {preview && (
                <img
                  id="Avatar-Preview"
                  src={preview}
                  className="w-full h-full object-cover"
                  alt="avatar"
                />
              )}

              <input
                type="file"
                accept="image/*"
                className="absolute bottom-0 -left-3/4 -z-30 opacity-0"
                ref={inputRef}
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    setValue("photo", e.target.files[0], {
                      shouldValidate: true,
                    });
                  }
                }}
              />
            </label>
            {preview && (
              <button
                type="button"
                onClick={() =>
                  setValue("photo", undefined, {shouldValidate: true})
                }
                className="rounded-full py-2 px-3 bg-[#FFFFFF33] backdrop-blur-sm font-bold text-sm"
              >
                Delete
              </button>
            )}
            <p className="text-sm text-red-500">
              {errors.photo?.message && "Harus upload foto"}
            </p>
          </div>

          {/* Name */}
          <label className="flex flex-col gap-2">
            <p>Nama</p>
            <input
              type="text"
              {...register("name")}
              className="appearance-none outline-none rounded-full py-3 px-[18px] bg-[#FFFFFF33] backdrop-blur-sm font-semibold placeholder:font-normal placeholder:text-white focus:ring-1 focus:ring-white transition-all duration-300"
              placeholder="Nama lengkap"
            />
            <p className="text-sm text-red-500">{errors.name?.message}</p>
          </label>

          {/* Email */}
          <label className="flex flex-col gap-2">
            <p>Email</p>
            <input
              type="email"
              {...register("email")}
              className="appearance-none outline-none rounded-full py-3 px-[18px] bg-[#FFFFFF33] backdrop-blur-sm font-semibold placeholder:font-normal placeholder:text-white focus:ring-1 focus:ring-white transition-all duration-300"
              placeholder="Email...."
            />
            <p className="text-sm text-red-500">{errors.email?.message}</p>
          </label>

          {/* Password */}
          <label className="flex flex-col gap-2">
            <p>Password</p>
            <input
              type="password"
              {...register("password")}
              className="appearance-none outline-none rounded-full py-3 px-[18px] bg-[#FFFFFF33] backdrop-blur-sm font-semibold placeholder:font-normal placeholder:text-white focus:ring-1 focus:ring-white transition-all duration-300"
              placeholder="Password..."
            />
          </label>
          <p className="text-sm text-red-500">{errors.password?.message}</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            disabled={isPending}
            type="submit"
            className="w-full rounded-full py-3 px-[18px] bg-white text-center font-bold text-premiere-black"
          >
            Create New Account
          </button>
          <Link
            to="/sign-in"
            className="w-full rounded-full py-3 px-[18px] bg-white/10 text-center font-bold"
          >
            Sign In
          </Link>
        </div>
      </form>
    </div>
  );
}
