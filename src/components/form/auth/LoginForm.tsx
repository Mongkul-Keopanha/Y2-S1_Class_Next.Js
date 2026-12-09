'use client'

import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
interface LoginFormType{
    email:string,
    password: string
}

export default function LoginForm() {
    const {register, handleSubmit, formState:{errors}} = useForm({
        defaultValues:{
            email: "",
            password: ""
        }
        }
    )

    const router = useRouter();

    const onHandleLoginForm = async (e:LoginFormType)=>{
        console.log("Login request: ",e)
       
        try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(e),
      });
      if (response.ok) {
        const responseData = await response.json();
        console.log("User register: ",responseData);
        router.push('/dashboard')
      }
    } catch (e) {
      console.log("Error: ", e);
    }
    }

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 text-zinc-950 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
  <div className="mb-6 flex flex-col space-y-1.5">
    <h3 className="text-2xl font-semibold leading-none tracking-tight">
      Login
    </h3>
    <p className="text-sm text-zinc-500 dark:text-zinc-400">
      Enter your email and password to sign in to your account
    </p>
  </div>

  <form
  onSubmit={handleSubmit(onHandleLoginForm)}
  className="space-y-4">
    <div className="space-y-2">
      <label
        htmlFor="email"
        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Email
      </label>
      <input
        id="email"
        type="email"
        placeholder="name@example.com"
        required
        className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
        {...register("email")}
      />
    </div>

    <div className="space-y-2">
      <label
        htmlFor="password"
        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Password
      </label>
      <input
        id="password"
        type="password"
        placeholder="Enter your password"
        required
        className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
        {...register("password")}
      />
    </div>

    <button
      type="submit"
      className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90 dark:focus-visible:ring-zinc-300"
    >
      Login
    </button>
  </form>
</div>

  )
}