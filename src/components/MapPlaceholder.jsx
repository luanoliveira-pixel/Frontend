// Substitui a imagem de satélite/localização do Figma: não há integração de mapas
// no projeto ainda, então isso é só um SVG decorativo (gradiente + contorno) pra dar
// a ideia de uma área vista de cima, sem depender de uma API externa. Usado tanto no
// mapa do piquete quanto na "localização em foco" de animal/sensor.
//
// O gradiente de fundo é CSS (sempre preenche o contêiner, qualquer proporção).
// O contorno fica num SVG à parte com preserveAspectRatio="meet", que nunca estica
// nem corta a forma — só a encolhe/centraliza quando o contêiner é muito diferente
// de um quadrado.
const OUTLINES = [
  'M35,70 L45,25 L75,15 L90,35 L70,55 L80,80 L55,90 Z',
  'M20,55 L50,20 L85,30 L75,60 L90,75 L60,90 L30,80 Z',
  'M30,20 L80,25 L85,60 L60,85 L25,70 L15,45 Z',
];

export default function MapPlaceholder({ variant = 0, className = '' }) {
  const outline = OUTLINES[variant % OUTLINES.length];

  return (
    <div className={`bg-gradient-to-br from-[#2E4A2F] to-[#4A6B3C] ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="h-full w-full">
        <path d={outline} fill="#8FA97A" fillOpacity="0.55" stroke="#CCED6B" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
