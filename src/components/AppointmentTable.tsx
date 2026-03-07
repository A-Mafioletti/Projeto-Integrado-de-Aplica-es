import React from 'react';

// Mock Data Type
export type Appointment = {
  id: string;
  clientName: string;
  service: string;
  date: string;
  time: string;
  status: 'Confirmado' | 'Pendente' | 'Cancelado';
};

interface AppointmentTableProps {
  appointments: Appointment[];
}

export const AppointmentTable: React.FC<AppointmentTableProps> = ({ appointments }) => {
  const getStatusBadge = (status: Appointment['status']) => {
    switch(status) {
      case 'Confirmado':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">Confirmado</span>;
      case 'Pendente':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">Pendente</span>;
      case 'Cancelado':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800">Cancelado</span>;
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <div className="overflow-hidden bg-white shadow-sm ring-1 ring-slate-200 sm:rounded-xl">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900 sm:pl-6">
              Cliente
            </th>
            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">
              Serviço
            </th>
            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">
              Data e Hora
            </th>
            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {appointments.map((appointment) => (
            <tr key={appointment.id} className="hover:bg-slate-50 transition-colors">
              <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900 sm:pl-6 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs uppercase shadow-inner">
                  {appointment.clientName.charAt(0)}
                </div>
                {appointment.clientName}
              </td>
              <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
                {appointment.service}
              </td>
              <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
                <div className="flex flex-col">
                  <span className="font-medium text-slate-700">{appointment.date}</span>
                  <span className="text-xs">{appointment.time}</span>
                </div>
              </td>
              <td className="whitespace-nowrap px-3 py-4 text-sm">
                {getStatusBadge(appointment.status)}
              </td>
            </tr>
          ))}
          {appointments.length === 0 && (
            <tr>
              <td colSpan={4} className="py-10 text-center text-slate-500 text-sm">
                Nenhum agendamento encontrado para hoje.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
