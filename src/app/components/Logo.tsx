export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 3h7v10.5L21.5 3H30L19.5 14.5 30.5 29H22l-7.6-10.2L12 21.4V29H5z" fill="#a3e635" />
      <path d="M12 21.4l2.4-2.6L22 29h-3.6z" fill="#65a30d" />
    </svg>
  );
}
