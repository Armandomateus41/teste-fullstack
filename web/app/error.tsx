'use client';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" aria-live="assertive" style={{ color: 'crimson', display: 'grid', gap: 12 }}>
      <div>Ocorreu um erro ao carregar a página.</div>
      <div style={{ fontSize: 12, color: '#900' }}>{error.message}</div>
      <button onClick={reset} style={{ width: 'fit-content' }}>Tentar novamente</button>
    </div>
  );
}


