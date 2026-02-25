import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { AuthPage } from "@/features/auth/components/AuthPage";
import { Link } from "@/i18n/routing";

export default function RegisterPage() {
    return (
        <AuthPage
            imageSrc="/images/auth-register.jpg"
            quote="Discover the soul of the city."
            description="Join a community of travelers seeking authentic connections and hidden gems."
        >
            <RegisterForm />
            <div className="mt-4 text-center text-sm">
                Already have an account?{' '}
                <Link href="/login" className="underline">
                    Sign in
                </Link>
            </div>
        </AuthPage>
    );
}
