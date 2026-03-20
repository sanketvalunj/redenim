// Pill chip: { icon, label } — used around jean graphic
export default function FloatingChip({ icon, label, style }) {
  return <div className="float chip" style={style}>{icon} {label}</div>
}
