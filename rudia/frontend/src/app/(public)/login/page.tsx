'use client';

import FormularioLogin from "@/components/login/FormularioLogin";

interface LoginPageProps {
    searchParams: {
        redirect?: string;
    };
}

export default function Login({
    searchParams,
}: LoginPageProps) {
    return (
        <div className="w-sm md:w-md lg:w-lg m-auto mt-16 p-12 border shadow-md rounded-md">
            <FormularioLogin redirectUrl={searchParams.redirect} />
        </div>
    );
}