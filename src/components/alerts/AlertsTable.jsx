import Link from 'next/link';

// Tabela de alertas recentes. Colunas limitadas ao que o backend de fato expõe hoje
// (GET /alertas só traz título, mensagem e data — sem tipo/origem/status separados),
// então a tabela não inventa colunas que o dado não sustenta.
export default function AlertsTable({ alertas, total }) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[11px] uppercase tracking-wide text-white/40">
              <th className="border-b border-white/10 px-2 pb-3 font-medium">Alerta</th>
              <th className="border-b border-white/10 px-2 pb-3 font-medium">Descrição</th>
              <th className="border-b border-white/10 px-2 pb-3 font-medium">Data/hora</th>
            </tr>
          </thead>
          <tbody>
            {alertas.map((alerta) => (
              <tr key={alerta.id} className="border-b border-white/5 text-[13px] last:border-0 hover:bg-white/[0.03]">
                <td className="px-2 py-3 font-medium text-white">{alerta.titulo}</td>
                <td className="px-2 py-3 text-white/60">{alerta.descricao}</td>
                <td className="whitespace-nowrap px-2 py-3 text-white/40">{alerta.data}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {total > alertas.length && (
        <Link href="/alerts" className="mt-3 self-start text-[13px] text-[#CCED6B]">
          Ver todos
        </Link>
      )}
    </div>
  );
}
