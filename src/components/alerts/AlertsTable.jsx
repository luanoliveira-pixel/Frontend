import { BellIcon } from '../icons';

// Lista de alertas recentes (não é mais tabela). Colunas limitadas ao que o backend de fato
// expõe hoje (GET /alertas só traz título, mensagem e data — sem tipo/origem/status
// separados), então não há como colorir o ícone por categoria real: fica neutro pra todos.
// O link "Ver tudo" saiu daqui e foi para o SectionHeader que envolve o card.
export default function AlertsTable({ alertas }) {
  return (
    <ul className="flex flex-1 flex-col">
      {alertas.map((alerta) => (
        <li key={alerta.id} className="flex items-center gap-3 border-b border-white/5 py-3 last:border-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-white/60">
            <BellIcon className="h-4 w-4" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-[15px] font-medium text-white">{alerta.titulo}</span>
            <span className="truncate text-[12px] text-white/50">{alerta.descricao}</span>
          </div>
          <span className="shrink-0 whitespace-nowrap text-[12px] text-white/40">{alerta.data}</span>
        </li>
      ))}
    </ul>
  );
}
