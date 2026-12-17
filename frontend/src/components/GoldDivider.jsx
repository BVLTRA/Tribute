export default function GoldDivider({ align = 'left', width = 36 }) {
  return (
    <div
      className={`gold-divider gold-divider--${align}`}
      style={{ width: `${width}px` }}
      aria-hidden="true"
    />
  );
}