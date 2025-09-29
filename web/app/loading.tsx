export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" style={{ display: 'grid', gap: 12 }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} style={{ border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
          <div style={{ width: '40%', height: 14, background: '#f2f2f2', borderRadius: 4, marginBottom: 8 }} />
          <div style={{ width: '20%', height: 12, background: '#f5f5f5', borderRadius: 4 }} />
        </div>
      ))}
    </div>
  );
}


