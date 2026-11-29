import { LoginForm } from "@/components/form/login-form";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-svh w-full items-center justify-between gap-6">
      <div className="w-full bg-primary py-6">
        <h1 className="text-8xl font-bold tracking-tight text-center">
          Welcome Back
        </h1>
        <p className="text-2xl text-center text-white">
          Dishari Micro Credit Software Solution
        </p>
      </div>

      <div className="w-full max-w-sm">
        <LoginForm />
      </div>

      <div className="w-full bg-primary py-6">
        <h1 className="text-7xl font-bold tracking-tight text-center">
          Dishari Sanchay O Rindan Samobay Samity LTD
        </h1>
        <p className="text-2xl text-center text-white mt-2">
          Bagdob Bazar, Chandas, Mohadevpur, Naogaon.
        </p>
        <p className="text-2xl text-center text-gray-300 mt-2">
          Powered by: Imran Hossain || Mobile:{" "}
          <Link className="underline" href="https://wa.me/8801646048556">
            +88 01646-048556
          </Link>{" "}
          || E-mail: imranh.dev1@gmail.com || Web:{" "}
          <Link
            className="underline"
            href="https://imranh-dev-portfolio.vercel.app"
            target="_blank"
          >
            imranhossain.com
          </Link>
        </p>
      </div>
    </div>
  );
}
