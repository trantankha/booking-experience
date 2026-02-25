"use client";

import { useAuthStore } from "@/lib/store/auth";
import { useRouter } from "@/i18n/routing";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
    const { user, logout, isAuthenticated } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        // If not authenticated, redirect to login
        // In a real app, middleware or HOC should handle this
        // But client-side check is also good
        if (!isAuthenticated) {
            // We allow brief flash or use layout protection
            router.push("/login");
        }
    }, [isAuthenticated, router]);

    if (!user) return <div>Loading...</div>;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            <div className="bg-card p-6 rounded-lg border shadow-sm">
                <h2 className="text-xl font-semibold mb-2">Welcome, {user.full_name}</h2>
                <p className="text-muted-foreground mb-4">Email: {user.email}</p>
                <p className="text-muted-foreground mb-4">Role: {user.role}</p>
                <p className="text-muted-foreground mb-4">ID: {user.id}</p>

                <Button onClick={() => {
                    logout();
                    router.push("/login");
                }}>
                    Logout
                </Button>
            </div>
        </div>
    );
}
