export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" style={{ display: 'grid', gap: 16 }}>
      <div>
        <div style={{ width: '30%', height: 18, background: '#f2f2f2', borderRadius: 4, marginBottom: 8 }} />
        <div style={{ width: '20%', height: 12, background: '#f5f5f5', borderRadius: 4 }} />
      </div>
      <div>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 12, alignItems: 'center', marginBottom: 8 }}>
            <div style={{ height: 12, background: '#f2f2f2', borderRadius: 4 }} />
            <div style={{ height: 12, background: '#f5f5f5', borderRadius: 4 }} />
          </div>
        ))}
      </div>
    </div>
  );
}


