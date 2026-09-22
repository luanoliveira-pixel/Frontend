import MapPlaceholder from '../MapPlaceholder';
import { tipoLabel } from '../../mocks/sensores';

export default function SensorDetailPanel({ sensor }) {
  return (
    <div className="flex h-full w-full flex-1 flex-col">
      <div className="h-[60%] min-h-[340px] w-full shrink-0">
        <MapPlaceholder variant={Number(sensor.id)} className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col gap-4 rounded-t-[4px] bg-[#F8F8F0] px-6 py-6">
        <h1 className="text-[20px] font-medium text-[#090909]">{sensor.descricao}</h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[#090909]/60">
          <span className="whitespace-nowrap">{sensor.enderecoMac}</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{tipoLabel(sensor.tipo)}</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{sensor.nivelBateria}% bateria</span>
        </div>
      </div>
    </div>
  );
}
