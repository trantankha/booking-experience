"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";
import { Link, useRouter } from "@/i18n/routing";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/lib/store/auth";

const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginSchema = z.infer<typeof loginSchema>;

export function LoginForm() {
    const router = useRouter();
    const login = useAuthStore((state) => state.login);
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginSchema) => {
        setIsLoading(true);
        setError(null);
        try {
            await login(data);
            router.push("/dashboard");
        } catch (err: any) {
            // Handle Axios error
            if (err.response?.status === 401) {
                setError("Invalid email or password");
            } else {
                setError("An error occurred. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full space-y-8">
            <div>
                <h1 className="text-3xl font-serif font-bold text-white mb-2 tracking-wide">Welcome back</h1>
                <p className="text-gray-400 text-sm">
                    Enter your details to access your curated journey.
                </p>
            </div>

            <div className="space-y-4">
                {/* social login buttons */}
                <div className="flex flex-col gap-3">
                    <Button variant="outline" className="w-full bg-transparent border-[#3F352A] text-white hover:bg-[#3F352A] hover:text-white h-12 flex items-center justify-center font-normal" disabled={isLoading}>
                        <svg className="w-4 h-4 mr-3" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Continue with Google
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent border-[#3F352A] text-white hover:bg-[#3F352A] hover:text-white h-12 flex items-center justify-center font-normal" disabled={isLoading}>
                        <svg className="w-4 h-4 mr-3" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.05 2.59.7 3.25.7.65 0 2.18-.79 3.82-.63 1.25.04 2.4.45 3.32 1.33-2.92 1.5-2.45 5.51.5 6.47-.64 1.83-1.52 3.65-2.89 5.1zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>
                        Continue with Apple
                    </Button>
                </div>

                <div className="flex items-center justify-center text-sm text-[#8A7F72] py-2">
                    <span className="h-px flex-1 bg-[#2F271E]" />
                    <span className="mx-4">Or sign in with email</span>
                    <span className="h-px flex-1 bg-[#2F271E]" />
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {error && (
                    <div className="bg-red-900/50 text-red-200 border border-red-800 text-sm p-3 rounded-md">
                        {error}
                    </div>
                )}

                <div className="space-y-2">
                    <div className="mb-2">
                        <Label htmlFor="email" className="text-gray-200 text-sm font-medium">Email Address</Label>
                    </div>
                    <Input
                        id="email"
                        placeholder="name@example.com"
                        type="email"
                        autoCapitalize="none"
                        autoComplete="email"
                        autoCorrect="off"
                        disabled={isLoading}
                        className="bg-[#302820] border-[#3F352A] text-white placeholder:text-gray-500 rounded-md focus-visible:ring-[#f59e0b] h-11"
                        {...register("email")}
                    />
                    {errors.email && (
                        <p className="text-sm text-red-500">{errors.email.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password" className="text-gray-200 text-sm font-medium">Password</Label>
                        <Link href="/forgot-password" className="text-sm font-medium text-[#f59e0b] hover:text-[#d97706] transition-colors">
                            Forgot password?
                        </Link>
                    </div>
                    <div className="relative">
                        <Input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            placeholder="Enter your password"
                            disabled={isLoading}
                            className="bg-[#302820] border-[#3F352A] text-white placeholder:text-gray-500 rounded-md focus-visible:ring-[#f59e0b] h-11 pr-10"
                            {...register("password")}
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
                            {/* Eye-off icon */}
                            <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 18">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1.933 10.909A4.357 4.357 0 0 1 1 9c0-1 4-6 9-6m7.6 3.8A5.068 5.068 0 0 1 19 9c0 1-3 6-9 6-.314 0-.62-.014-.918-.04M2 17 18 1m-5 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            </svg>
                        </div>
                    </div>
                    {errors.password && (
                        <p className="text-sm text-red-500">{errors.password.message}</p>
                    )}
                </div>

                <div className="pt-2">
                    <Button type="submit" className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-[#2A1D0B] font-bold h-11 text-base rounded-md transition-colors" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Sign In
                    </Button>
                </div>
            </form>
        </div>
    );
}
