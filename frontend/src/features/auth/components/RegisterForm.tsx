"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";
import { useRouter } from "@/i18n/routing";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/lib/store/auth";

const registerSchema = z.object({
    full_name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

type RegisterSchema = z.infer<typeof registerSchema>;

export function RegisterForm() {
    const router = useRouter();
    const registerUser = useAuthStore((state) => state.register);
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterSchema>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterSchema) => {
        setIsLoading(true);
        setError(null);
        try {
            await registerUser({
                email: data.email,
                password: data.password,
                full_name: data.full_name,
            });
            // Redirect to login or show success message
            // For now, redirect to login
            router.push("/login?registered=true");
        } catch (err: any) {
            if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError("Registration failed. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full mx-auto space-y-6">
            <div>
                <h2 className="text-3xl font-serif font-bold text-white mb-2">Become a Traveler</h2>
                <p className="text-gray-400">
                    Unlock exclusive experiences and curated local guides.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {error && (
                    <div className="bg-red-900/50 text-red-200 border border-red-800 text-sm p-3 rounded-md">
                        {error}
                    </div>
                )}

                <div className="space-y-2">
                    <Label htmlFor="full_name" className="text-gray-300 font-medium">Full Name</Label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                            </svg>
                        </div>
                        <Input
                            id="full_name"
                            placeholder="e.g. Alex Johnson"
                            disabled={isLoading}
                            className="bg-[#2A2621] border-[#3F3A33] text-white placeholder:text-gray-500 rounded-md pl-10 focus-visible:ring-[#f59e0b] h-12"
                            {...register("full_name")}
                        />
                    </div>
                    {errors.full_name && (
                        <p className="text-sm text-red-500">{errors.full_name.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-300 font-medium">Email Address</Label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 16">
                                <path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z" />
                                <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z" />
                            </svg>
                        </div>
                        <Input
                            id="email"
                            placeholder="name@example.com"
                            type="email"
                            disabled={isLoading}
                            className="bg-[#2A2621] border-[#3F3A33] text-white placeholder:text-gray-500 rounded-md pl-10 focus-visible:ring-[#f59e0b] h-12"
                            {...register("email")}
                        />
                    </div>
                    {errors.email && (
                        <p className="text-sm text-red-500">{errors.email.message}</p>
                    )}
                </div>

                <div className="flex gap-4">
                    <div className="space-y-2 flex-1">
                        <Label htmlFor="password" className="text-gray-300 font-medium">Password</Label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 20">
                                    <path d="M14 7h-1.5V4.5a4.5 4.5 0 1 0-9 0V7H2a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Zm-5 8a1 1 0 1 1-2 0v-3a1 1 0 1 1 2 0v3Zm1.5-8h-5V4.5a2.5 2.5 0 1 1 5 0V7Z" />
                                </svg>
                            </div>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Create password"
                                disabled={isLoading}
                                className="bg-[#2A2621] border-[#3F3A33] text-white placeholder:text-gray-500 rounded-md pl-10 focus-visible:ring-[#f59e0b] h-12"
                                {...register("password")}
                            />
                        </div>
                        {errors.password && (
                            <p className="text-sm text-red-500">{errors.password.message}</p>
                        )}
                    </div>
                    <div className="space-y-2 flex-1">
                        <Label htmlFor="confirmPassword" className="text-gray-300 font-medium">Confirm Password</Label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 12.25V1m0 11.25a2.25 2.25 0 0 0 0 4.5m0-4.5a2.25 2.25 0 0 1 0 4.5M4 19v-2.25m6-13.819a2.25 2.25 0 0 0 .5-4.431V1m-.5 1.931A2.25 2.25 0 0 1 10 7.362V19m6-4.359a2.25 2.25 0 0 0 .5-4.431V1m-.5 1.931A2.25 2.25 0 0 1 16 7.362V19" />
                                </svg>
                            </div>
                            <Input
                                id="confirmPassword"
                                type="password"
                                placeholder="Repeat password"
                                disabled={isLoading}
                                className="bg-[#2A2621] border-[#3F3A33] text-white placeholder:text-gray-500 rounded-md pl-10 focus-visible:ring-[#f59e0b] h-12"
                                {...register("confirmPassword")}
                            />
                        </div>
                        {errors.confirmPassword && (
                            <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
                        )}
                    </div>
                </div>

                <div className="flex items-start space-x-3 pt-2">
                    <input
                        id="subscribe"
                        type="checkbox"
                        disabled={isLoading}
                        className="mt-1 h-5 w-5 rounded border-[#3F3A33] bg-[#2A2621] text-[#f59e0b] focus:ring-[#f59e0b]"
                    />
                    <label htmlFor="subscribe" className="text-sm text-gray-400 leading-tight">
                        Subscribe to cultural stories and travel tips. We promise not to spam.
                    </label>
                </div>

                <div className="pt-4">
                    <Button type="submit" className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-black font-semibold h-12 text-lg rounded-md transition-colors" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                        Begin Your Journey
                        <svg className="w-5 h-5 ml-2 font-bold" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
                        </svg>
                    </Button>
                </div>
            </form>

            <div className="mt-8 space-y-6">
                <div className="flex items-center justify-center text-sm text-gray-500">
                    <span className="h-px w-16 bg-[#3F3A33]" />
                    <span className="mx-4">Or join with</span>
                    <span className="h-px w-16 bg-[#3F3A33]" />
                </div>

                <div className="flex gap-4">
                    <Button variant="outline" className="flex-1 bg-[#2A2621] border-[#3F3A33] text-white hover:bg-[#3F3A33] hover:text-white h-12" disabled={isLoading}>
                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /><path d="M1 1h22v22H1z" fill="none" /></svg>
                        Google
                    </Button>
                    <Button variant="outline" className="flex-1 bg-[#2A2621] border-[#3F3A33] text-white hover:bg-[#3F3A33] hover:text-white h-12" disabled={isLoading}>
                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.05 2.59.7 3.25.7.65 0 2.18-.79 3.82-.63 1.25.04 2.4.45 3.32 1.33-2.92 1.5-2.45 5.51.5 6.47-.64 1.83-1.52 3.65-2.89 5.1zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>
                        Apple
                    </Button>
                </div>
            </div>
        </div>
    );
}
