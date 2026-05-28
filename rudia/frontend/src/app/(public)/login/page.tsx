'use client';
import FormularioLogin from "@/components/login/FormularioLogin";

interface LoginPageProps {
    searchParams: Promise<{
        redirect?: string;
    }>;
}

export default async function Login({
    searchParams,
}: LoginPageProps) {

    const params = await searchParams;

    return (
        <div className="w-sm md:w-md lg:w-lg m-auto mt-16 p-12 border shadow-md rounded-md">
            <FormularioLogin redirectUrl={params.redirect} />
        </div>
    );
}