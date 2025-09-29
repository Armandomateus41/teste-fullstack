'use client';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const message = error?.message || 'Erro ao carregar produto.';
  return (
    <div role="alert" aria-live="assertive" style={{ color: 'crimson', display: 'grid', gap: 12 }}>
      <div>{message}</div>
      <button onClick={reset} style={{ width: 'fit-content' }}>Tentar novamente</button>
    </div>
  );
}


