export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // layout simply provides full viewport height; individual pages handle
    // the split-screen design (image + form) using AuthPage component.
    return <div className="min-h-screen">{children}</div>;
}
