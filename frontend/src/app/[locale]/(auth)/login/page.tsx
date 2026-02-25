import { LoginForm } from "@/features/auth/components/LoginForm";
import { AuthPage } from "@/features/auth/components/AuthPage";
import { Link } from "@/i18n/routing";

export default function LoginPage() {
    return (
        <AuthPage
            imageSrc="/images/auth-login.jpg" // Using the updated jpg asset
            quote="Travel is the only thing you buy that makes you richer."
            description="Connect with local artisans"
        >
            <LoginForm />
            <div className="mt-4 text-center text-sm">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="font-bold text-[#f59e0b] hover:underline">
                    Create an account
                </Link>
            </div>
        </AuthPage>
    );
}
