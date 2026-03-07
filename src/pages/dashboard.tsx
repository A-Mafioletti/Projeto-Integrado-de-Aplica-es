import Head from 'next/head';
import Link from 'next/link';
import { AppointmentTable, Appointment } from '@/components/AppointmentTable';

export default function Dashboard() {
  // Fake mock data for the MVP
  const todayAppointments: Appointment[] = [
    {
      id: '1',
      clientName: 'Maria Silva',
      service: 'Manutenção Preventiva',
      date: 'Hoje',
      time: '09:00',
      status: 'Confirmado'
    },
    {
      id: '2',
      clientName: 'João Oliveira',
      service: 'Instalação de Ar Condicionado',
      date: 'Hoje',
      time: '14:30',
      status: 'Pendente'
    },
    {
      id: '3',
      clientName: 'Ana Beatriz',
      service: 'Orçamento - Elétrica',
      date: 'Hoje',
      time: '16:00',
      status: 'Cancelado'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Head>
        <title>Dashboard - Gerenciador de Agendamentos</title>
      </Head>

      {/* Header/Navbar */}
      <header className="bg-white shadow-sm ring-1 ring-slate-200/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">Gerenciagend</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 mr-2">
                <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden border border-slate-300">
                  {/* User avatar placeholder */}
                  <svg className="h-5 w-5 text-slate-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-700">Prestador</span>
              </div>
              <Link href="/">
                <button className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">
                  Sair
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Visão Geral</h1>
          <p className="mt-1 text-sm text-slate-500">Aqui estão seus agendamentos para o dia de hoje.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
          <div className="bg-white overflow-hidden shadow-sm ring-1 ring-slate-200 rounded-xl relative group">
            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-slate-500 truncate">Agendamentos Hoje</dt>
              <dd className="mt-2 text-3xl font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">3</dd>
            </div>
          </div>
          <div className="bg-white overflow-hidden shadow-sm ring-1 ring-slate-200 rounded-xl relative group">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-slate-500 truncate">Confirmados</dt>
              <dd className="mt-2 text-3xl font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors">1</dd>
            </div>
          </div>
          <div className="bg-white overflow-hidden shadow-sm ring-1 ring-slate-200 rounded-xl relative group">
            <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-slate-500 truncate">Pendentes</dt>
              <dd className="mt-2 text-3xl font-semibold text-slate-900 group-hover:text-amber-600 transition-colors">1</dd>
            </div>
          </div>
        </div>

        {/* Agendamentos Table Section */}
        <div className="bg-white rounded-xl shadow-sm ring-1 ring-slate-200 overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
            <h3 className="text-base font-semibold leading-6 text-slate-900 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-indigo-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
              </svg>
              Próximos Agendamentos
            </h3>
            <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors">
              Ver todos →
            </button>
          </div>
          <div className="p-0 sm:p-4">
            <AppointmentTable appointments={todayAppointments} />
          </div>
        </div>
      </main>
    </div>
  );
}
