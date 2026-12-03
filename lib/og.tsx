// Shared pieces for the generated icons and social images (rendered by next/og, so inline styles only).

/** Hex versions of the design tokens: next/og can't read CSS variables or oklch(). */
export const og = {
  background: "#000000",
  foreground: "#ffffff",
  muted: "#a3a3a3",
  brand: "#33bcdb",
  brandLight: "#a6e4ef",
  grid: "rgba(255, 255, 255, 0.06)",
} as const

/** `kd.` monogram: the initials of the wordmark, with its cyan dot. */
export function Monogram({ size, radius = 0 }: { size: number; radius?: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: og.background,
        borderRadius: radius,
        color: og.foreground,
        fontSize: size * 0.56,
        letterSpacing: "-0.06em",
        lineHeight: 1,
        paddingBottom: size * 0.08,
      }}
    >
      kd
      <span style={{ color: og.brand }}>.</span>
    </div>
  )
}
