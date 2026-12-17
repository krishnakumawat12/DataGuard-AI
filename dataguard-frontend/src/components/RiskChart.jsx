export default function RiskChart({ data = [] }) {
  const points = normalize(data);
  if (!points.length) {
    return <div className="chart-empty">No risk trend data available.</div>;
  }

  const width = 760, height = 240, padX = 35, padY = 28;
  const values = points.map((p) => Number(p.value));
  const max = Math.max(100, ...values);
  const min = Math.min(0, ...values);
  const xStep = (width - padX * 2) / Math.max(points.length - 1, 1);
  const y = (v) => height - padY - ((v - min) / (max - min || 1)) * (height - padY * 2);
  const coords = points.map((p, i) => `${padX + i * xStep},${y(p.value)}`).join(" ");

  return (
    <div className="chart-container">
      <svg viewBox={`0 0 ${width} ${height}`} className="risk-chart" preserveAspectRatio="none">
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={padX} x2={width - padX} y1={y(v)} y2={y(v)} className="chart-grid" />
            <text x="4" y={y(v) + 4} className="chart-label">{v}</text>
          </g>
        ))}
        <polyline points={coords} className="chart-line" fill="none" />
        {points.map((p, i) => <circle key={i} cx={padX + i * xStep} cy={y(p.value)} r="4" className="chart-point" />)}
      </svg>
      <div className="chart-axis">{points.map((p, i) => <span key={i}>{p.label}</span>)}</div>
    </div>
  );
}

function normalize(data) {
  const arr = Array.isArray(data) ? data : data?.data || data?.trend || data?.items || [];
  return arr.map((item, i) => ({
    label: item.label || item.date || item.day || `P${i + 1}`,
    value: Number(item.value ?? item.risk ?? item.score ?? 0)
  }));
}
