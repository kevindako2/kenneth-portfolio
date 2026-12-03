import { ImageResponse } from "next/og"

import { Monogram } from "@/lib/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

// No radius: iOS applies its own rounded mask.
export default function AppleIcon() {
  return new ImageResponse(<Monogram size={size.width} />, size)
}
