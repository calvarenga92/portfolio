// Fundo com profundidade: duas luzes desfocadas que andam devagar, uma grade de
// pontos que some nas bordas e um brilho no topo. Fica atrás de tudo e não
// recebe clique.
export function Ambient() {
  return (
    <div aria-hidden="true" className="ambient pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-grid absolute inset-0" />
      <div className="ambient-orb ambient-orb--a" />
      <div className="ambient-orb ambient-orb--b" />
      <div className="ambient-orb ambient-orb--c" />
      <div className="ambient-vignette absolute inset-0" />
    </div>
  );
}
