"use client"

import PixelBlast from "@/components/PixelBlast"

export function HeroPixelBlast() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-75">
      <PixelBlast
        className="h-full w-full"
        style={{ width: "100%", height: "100%", position: "relative" }}
        variant="square"
        pixelSize={4}
        color="#e17100"
        patternScale={3.25}
        patternDensity={1}
        pixelSizeJitter={0}
        enableRipples
        rippleSpeed={0.4}
        rippleThickness={0.12}
        rippleIntensityScale={1.5}
        liquid={false}
        liquidStrength={0.12}
        liquidRadius={1.2}
        liquidWobbleSpeed={5}
        speed={1.15}
        edgeFade={0.25}
        transparent
      />
    </div>
  )
}
