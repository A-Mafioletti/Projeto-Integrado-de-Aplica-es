import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/Button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <Head>
        <title>Login - Gerenciador de Agendamentos</title>
        <meta name="description" content="Acesse o seu painel de prestador de serviços." />
      </Head>

      <main className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl ring-1 ring-slate-100/50 relative overflow-hidden">
        {/* Decorative subtle background shapes */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-cyan-400"></div>

        <div className="text-center mb-10 mt-4">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Bem-vindo(a)</h1>
          <p className="text-slate-500 text-sm">Gerencie seus agendamentos em um só lugar</p>
        </div>

        <div className="space-y-6">
          {/* Placeholder structure for Clerk / Authentication */}
          <div>
            <Link href="/dashboard" passHref legacyBehavior>
              <Button fullWidth variant="primary" className="py-3 text-base">
                Entrar na Conta (Login Stub)
              </Button>
            </Link>
          </div>
          
          <div className="text-center">
            <p className="text-xs text-slate-400 mt-6">
              Preparado para integração com <span className="font-semibold text-slate-500">Clerk</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
