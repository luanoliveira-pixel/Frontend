// Casco puro do card: sem título/ícone/valor embutidos — o cabeçalho de seção (título +
// "Ver tudo") agora mora fora do card, ver SectionHeader. Sem borda — a separação do fundo
// da página vem só do contraste com o --surface (#161616), raio no token de card (--radius-lg).
export default function Panel({ className = '', children }) {
  return (
    <section className={`flex flex-1 flex-col rounded-[var(--radius-lg)] bg-[#161616] p-6 ${className}`}>
      {children}
    </section>
  );
}
