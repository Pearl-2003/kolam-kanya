"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Sparkles, Download, RefreshCw, Palette, Shuffle } from "lucide-react"

export default function GeneratorPage() {
  const [gridSize, setGridSize] = useState([5])
  const [pattern, setPattern] = useState("pulli")
  const [complexity, setComplexity] = useState("medium")
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasGenerated, setHasGenerated] = useState(false)
  const [primaryColor, setPrimaryColor] = useState("#8B4513")
  const [backgroundColor, setBackgroundColor] = useState("#FFF8DC")
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const patterns = [
    { value: "pulli", label: "Pulli Kolam (Dot Kolam)" },
    { value: "kambi", label: "Kambi Kolam (Single Line)" },
    { value: "sikku", label: "Sikku Kolam (Interlaced)" },
    { value: "neli", label: "Neli Kolam (Four-fold)" },
    { value: "chikku", label: "Chikku Kolam (Complex)" },
    { value: "padi", label: "Padi Kolam (Step Pattern)" },
  ]

  const complexityOptions = [
    { value: "simple", label: "Simple (1:3:1)" },
    { value: "medium", label: "Medium (1:3:5:3:1)" },
    { value: "complex", label: "Complex (1:3:5:7:5:3:1)" },
    { value: "intricate", label: "Intricate (1:3:5:7:9:7:5:3:1)" },
  ]

  const colorSchemes = [
    { name: "Traditional Rice", primary: "#8B4513", bg: "#FFF8DC" },
    { name: "Chalk White", primary: "#FFFFFF", bg: "#2F4F4F" },
    { name: "Turmeric Yellow", primary: "#FFD700", bg: "#8B4513" },
    { name: "Rangoli Red", primary: "#DC143C", bg: "#FFF8DC" },
    { name: "Sacred Green", primary: "#228B22", bg: "#F0FFF0" },
  ]

  const generateKolam = async () => {
    setIsGenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext("2d")
      if (ctx) {
        drawAuthenticKolam(ctx, canvas.width, canvas.height)
        setHasGenerated(true)
      }
    }
    setIsGenerating(false)
  }

  const getKolamDotPattern = (complexity: string) => {
    switch (complexity) {
      case "simple":
        return [1, 3, 1]
      case "medium":
        return [1, 3, 5, 3, 1]
      case "complex":
        return [1, 3, 5, 7, 5, 3, 1]
      case "intricate":
        return [1, 3, 5, 7, 9, 7, 5, 3, 1]
      default:
        return [1, 3, 5, 3, 1]
    }
  }

  const drawAuthenticKolam = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = backgroundColor
    ctx.fillRect(0, 0, width, height)

    const dotPattern = getKolamDotPattern(complexity)
    const maxDots = Math.max(...dotPattern)
    const spacing = Math.min(width, height) / (maxDots + 2)
    const centerX = width / 2
    const centerY = height / 2

    const dotGrid = createDotGrid(centerX, centerY, spacing, dotPattern)

    // Add subtle shadow for depth
    ctx.shadowColor = "rgba(0, 0, 0, 0.1)"
    ctx.shadowBlur = 2
    ctx.shadowOffsetX = 1
    ctx.shadowOffsetY = 1

    // Draw pattern first, then dots on top
    switch (pattern) {
      case "pulli":
        drawPulliKolam(ctx, dotGrid, spacing)
        break
      case "kambi":
        drawKambiKolam(ctx, dotGrid, spacing)
        break
      case "sikku":
        drawSikkuKolam(ctx, dotGrid, spacing)
        break
      case "neli":
        drawNeliKolam(ctx, dotGrid, spacing)
        break
      case "chikku":
        drawChikkuKolam(ctx, dotGrid, spacing)
        break
      case "padi":
        drawPadiKolam(ctx, dotGrid, spacing)
        break
    }

    // Reset shadow for dots
    ctx.shadowColor = "transparent"
    ctx.shadowBlur = 0
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 0

    // Draw dots on top with better styling
    drawDots(ctx, dotGrid)
  }

  const createDotGrid = (centerX: number, centerY: number, spacing: number, dotPattern: number[]) => {
    const grid: { x: number; y: number; row: number; col: number }[] = []
    const totalRows = dotPattern.length
    const startY = centerY - ((totalRows - 1) * spacing) / 2

    dotPattern.forEach((dotsInRow, rowIndex) => {
      const y = startY + rowIndex * spacing
      const startX = centerX - ((dotsInRow - 1) * spacing) / 2

      for (let colIndex = 0; colIndex < dotsInRow; colIndex++) {
        const x = startX + colIndex * spacing
        grid.push({ x, y, row: rowIndex, col: colIndex })
      }
    })

    return grid
  }

  const drawDots = (ctx: CanvasRenderingContext2D, dotGrid: { x: number; y: number }[]) => {
    dotGrid.forEach((dot) => {
      // Create gradient for dots
      const gradient = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, 4)
      gradient.addColorStop(0, primaryColor)
      gradient.addColorStop(1, primaryColor + "80") // Add transparency

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(dot.x, dot.y, 4, 0, 2 * Math.PI)
      ctx.fill()

      // Add white center highlight
      ctx.fillStyle = backgroundColor
      ctx.beginPath()
      ctx.arc(dot.x, dot.y, 1.5, 0, 2 * Math.PI)
      ctx.fill()
    })
  }

  const drawPulliKolam = (ctx: CanvasRenderingContext2D, dotGrid: any[], spacing: number) => {
    ctx.strokeStyle = primaryColor
    ctx.lineWidth = 4
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    const dotPattern = getKolamDotPattern(complexity)
    let dotIndex = 0

    // Create traditional pulli kolam loops
    for (let rowIndex = 0; rowIndex < dotPattern.length; rowIndex++) {
      const dotsInRow = dotPattern[rowIndex]

      // Horizontal loops between adjacent dots
      for (let colIndex = 0; colIndex < dotsInRow - 1; colIndex++) {
        const dot1 = dotGrid[dotIndex + colIndex]
        const dot2 = dotGrid[dotIndex + colIndex + 1]

        if (dot1 && dot2) {
          const midX = (dot1.x + dot2.x) / 2
          const midY = (dot1.y + dot2.y) / 2
          const loopWidth = spacing * 0.7
          const loopHeight = spacing * 0.4

          // Draw smooth oval loop
          ctx.beginPath()
          ctx.ellipse(midX, midY, loopWidth / 2, loopHeight / 2, 0, 0, 2 * Math.PI)
          ctx.stroke()
        }
      }

      // Vertical connecting loops between rows
      if (rowIndex < dotPattern.length - 1) {
        const nextRowDots = dotPattern[rowIndex + 1]
        const nextRowStartIndex = dotIndex + dotsInRow

        // Connect overlapping dots between rows
        const minDots = Math.min(dotsInRow, nextRowDots)
        const currentRowOffset = Math.max(0, (dotsInRow - minDots) / 2)
        const nextRowOffset = Math.max(0, (nextRowDots - minDots) / 2)

        for (let i = 0; i < minDots - 1; i++) {
          const currentDot = dotGrid[dotIndex + currentRowOffset + i]
          const nextDot = dotGrid[nextRowStartIndex + nextRowOffset + i]
          const currentDot2 = dotGrid[dotIndex + currentRowOffset + i + 1]
          const nextDot2 = dotGrid[nextRowStartIndex + nextRowOffset + i + 1]

          if (currentDot && nextDot && currentDot2 && nextDot2) {
            // Create diamond-shaped connecting loop
            ctx.beginPath()
            ctx.moveTo(currentDot.x, currentDot.y + spacing * 0.2)
            ctx.bezierCurveTo(
              currentDot.x + spacing * 0.3,
              currentDot.y + spacing * 0.4,
              currentDot2.x - spacing * 0.3,
              currentDot2.y + spacing * 0.4,
              currentDot2.x,
              currentDot2.y + spacing * 0.2,
            )
            ctx.bezierCurveTo(
              currentDot2.x + spacing * 0.2,
              nextDot2.y - spacing * 0.2,
              nextDot2.x + spacing * 0.2,
              nextDot2.y - spacing * 0.2,
              nextDot2.x,
              nextDot2.y - spacing * 0.2,
            )
            ctx.bezierCurveTo(
              nextDot2.x - spacing * 0.3,
              nextDot2.y - spacing * 0.4,
              nextDot.x + spacing * 0.3,
              nextDot.y - spacing * 0.4,
              nextDot.x,
              nextDot.y - spacing * 0.2,
            )
            ctx.bezierCurveTo(
              nextDot.x - spacing * 0.2,
              currentDot.y + spacing * 0.2,
              currentDot.x - spacing * 0.2,
              currentDot.y + spacing * 0.2,
              currentDot.x,
              currentDot.y + spacing * 0.2,
            )
            ctx.stroke()
          }
        }
      }

      dotIndex += dotsInRow
    }
  }

  const drawKambiKolam = (ctx: CanvasRenderingContext2D, dotGrid: any[], spacing: number) => {
    ctx.strokeStyle = primaryColor
    ctx.lineWidth = 5
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    if (dotGrid.length < 3) return

    const dotPattern = getKolamDotPattern(complexity)
    let dotIndex = 0

    ctx.beginPath()

    // Start from top-left area
    const startDot = dotGrid[0]
    ctx.moveTo(startDot.x - spacing * 0.3, startDot.y - spacing * 0.3)

    // Create flowing path that weaves around all dots
    for (let rowIndex = 0; rowIndex < dotPattern.length; rowIndex++) {
      const dotsInRow = dotPattern[rowIndex]
      const isEvenRow = rowIndex % 2 === 0

      if (isEvenRow) {
        // Left to right
        for (let colIndex = 0; colIndex < dotsInRow; colIndex++) {
          const dot = dotGrid[dotIndex + colIndex]
          if (dot) {
            const controlX = dot.x + (colIndex === 0 ? -spacing * 0.4 : spacing * 0.4)
            const controlY = dot.y - spacing * 0.3
            ctx.bezierCurveTo(controlX, controlY, dot.x, dot.y - spacing * 0.4, dot.x + spacing * 0.3, dot.y)
          }
        }
      } else {
        // Right to left
        for (let colIndex = dotsInRow - 1; colIndex >= 0; colIndex--) {
          const dot = dotGrid[dotIndex + colIndex]
          if (dot) {
            const controlX = dot.x + (colIndex === dotsInRow - 1 ? spacing * 0.4 : -spacing * 0.4)
            const controlY = dot.y - spacing * 0.3
            ctx.bezierCurveTo(controlX, controlY, dot.x, dot.y - spacing * 0.4, dot.x - spacing * 0.3, dot.y)
          }
        }
      }

      dotIndex += dotsInRow
    }

    // Close the loop back to start
    const endDot = dotGrid[dotGrid.length - 1]
    ctx.bezierCurveTo(
      endDot.x - spacing * 0.5,
      endDot.y + spacing * 0.3,
      startDot.x - spacing * 0.5,
      startDot.y + spacing * 0.3,
      startDot.x - spacing * 0.3,
      startDot.y - spacing * 0.3,
    )

    ctx.stroke()
  }

  const drawSikkuKolam = (ctx: CanvasRenderingContext2D, dotGrid: any[], spacing: number) => {
    ctx.lineWidth = 3
    ctx.lineCap = "round"

    const dotPattern = getKolamDotPattern(complexity)
    let dotIndex = 0

    for (let rowIndex = 0; rowIndex < dotPattern.length - 1; rowIndex++) {
      const currentRowDots = dotPattern[rowIndex]

      for (let colIndex = 0; colIndex < currentRowDots - 1; colIndex++) {
        const dot1 = dotGrid[dotIndex + colIndex]
        const dot2 = dotGrid[dotIndex + colIndex + 1]

        if (dot1 && dot2) {
          const midX = (dot1.x + dot2.x) / 2
          const midY = (dot1.y + dot2.y) / 2
          const radius = spacing * 0.25

          // Draw interlaced loops with alternating colors for depth
          ctx.strokeStyle = primaryColor
          ctx.beginPath()
          ctx.arc(midX - radius * 0.7, midY, radius, 0, 2 * Math.PI)
          ctx.stroke()

          // Lighter color for overlapping part
          ctx.strokeStyle = primaryColor + "80"
          ctx.beginPath()
          ctx.arc(midX + radius * 0.7, midY, radius, 0, 2 * Math.PI)
          ctx.stroke()

          // Draw connecting curves
          ctx.strokeStyle = primaryColor
          ctx.beginPath()
          ctx.moveTo(midX - radius * 0.7, midY - radius)
          ctx.bezierCurveTo(midX, midY - radius * 1.5, midX, midY + radius * 1.5, midX + radius * 0.7, midY + radius)
          ctx.moveTo(midX - radius * 0.7, midY + radius)
          ctx.bezierCurveTo(midX, midY + radius * 1.5, midX, midY - radius * 1.5, midX + radius * 0.7, midY - radius)
          ctx.stroke()
        }
      }
      dotIndex += currentRowDots
    }
  }

  const drawNeliKolam = (ctx: CanvasRenderingContext2D, dotGrid: any[], spacing: number) => {
    ctx.lineWidth = 3
    ctx.lineCap = "round"

    const centerDot = dotGrid[Math.floor(dotGrid.length / 2)]
    if (!centerDot) return

    const petalCount = 8
    const innerRadius = spacing * 0.2
    const outerRadius = spacing * 0.6

    // Draw petals with gradient effect
    for (let i = 0; i < petalCount; i++) {
      const angle = (i * 2 * Math.PI) / petalCount
      const nextAngle = ((i + 1) * 2 * Math.PI) / petalCount

      const x1 = centerDot.x + Math.cos(angle) * innerRadius
      const y1 = centerDot.y + Math.sin(angle) * innerRadius
      const x2 = centerDot.x + Math.cos(angle) * outerRadius
      const y2 = centerDot.y + Math.sin(angle) * outerRadius
      const x3 = centerDot.x + Math.cos(nextAngle) * innerRadius
      const y3 = centerDot.y + Math.sin(nextAngle) * innerRadius

      // Create gradient for each petal
      const gradient = ctx.createLinearGradient(x1, y1, x2, y2)
      gradient.addColorStop(0, primaryColor)
      gradient.addColorStop(1, primaryColor + "60")

      ctx.strokeStyle = gradient
      ctx.fillStyle = gradient + "20"

      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.bezierCurveTo(x2, y2, x2, y2, x3, y3)
      ctx.bezierCurveTo(centerDot.x, centerDot.y, centerDot.x, centerDot.y, x1, y1)
      ctx.fill()
      ctx.stroke()
    }

    // Add decorative center
    ctx.strokeStyle = primaryColor
    ctx.fillStyle = backgroundColor
    ctx.beginPath()
    ctx.arc(centerDot.x, centerDot.y, innerRadius * 0.6, 0, 2 * Math.PI)
    ctx.fill()
    ctx.stroke()
  }

  const drawChikkuKolam = (ctx: CanvasRenderingContext2D, dotGrid: any[], spacing: number) => {
    ctx.lineWidth = 2
    ctx.lineCap = "round"

    const centerDot = dotGrid[Math.floor(dotGrid.length / 2)]
    if (!centerDot) return

    const layers = 4
    const points = 8

    for (let layer = 0; layer < layers; layer++) {
      const radius = spacing * (0.15 + layer * 0.15)
      const opacity = 1 - layer * 0.2

      ctx.strokeStyle =
        primaryColor +
        Math.floor(opacity * 255)
          .toString(16)
          .padStart(2, "0")

      for (let i = 0; i < points; i++) {
        const angle1 = (i * 2 * Math.PI) / points + (layer * Math.PI) / points
        const angle2 = ((i + 3) * 2 * Math.PI) / points + (layer * Math.PI) / points

        const x1 = centerDot.x + Math.cos(angle1) * radius
        const y1 = centerDot.y + Math.sin(angle1) * radius
        const x2 = centerDot.x + Math.cos(angle2) * radius
        const y2 = centerDot.y + Math.sin(angle2) * radius

        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.bezierCurveTo(centerDot.x, centerDot.y, centerDot.x, centerDot.y, x2, y2)
        ctx.stroke()
      }
    }
  }

  const drawPadiKolam = (ctx: CanvasRenderingContext2D, dotGrid: any[], spacing: number) => {
    ctx.lineWidth = 3
    ctx.lineCap = "round"

    const centerDot = dotGrid[Math.floor(dotGrid.length / 2)]
    if (!centerDot) return

    const steps = 5

    for (let step = 0; step < steps; step++) {
      const size = spacing * (0.15 + step * 0.12)
      const opacity = 1 - step * 0.15

      ctx.strokeStyle =
        primaryColor +
        Math.floor(opacity * 255)
          .toString(16)
          .padStart(2, "0")

      // Draw square with rounded corners
      ctx.beginPath()
      ctx.roundRect(centerDot.x - size, centerDot.y - size, size * 2, size * 2, size * 0.1)
      ctx.stroke()

      // Add decorative corner elements
      if (step > 0) {
        const cornerSize = size * 0.3
        const corners = [
          { x: centerDot.x - size, y: centerDot.y - size },
          { x: centerDot.x + size, y: centerDot.y - size },
          { x: centerDot.x + size, y: centerDot.y + size },
          { x: centerDot.x - size, y: centerDot.y + size },
        ]

        corners.forEach((corner) => {
          ctx.beginPath()
          ctx.arc(corner.x, corner.y, cornerSize, 0, 2 * Math.PI)
          ctx.stroke()
        })
      }
    }
  }

  const generateRandomPattern = () => {
    const randomPattern = patterns[Math.floor(Math.random() * patterns.length)]
    const randomComplexity = complexityOptions[Math.floor(Math.random() * complexityOptions.length)]
    const randomScheme = colorSchemes[Math.floor(Math.random() * colorSchemes.length)]

    setPattern(randomPattern.value)
    setComplexity(randomComplexity.value)
    setPrimaryColor(randomScheme.primary)
    setBackgroundColor(randomScheme.bg)

    setTimeout(() => generateKolam(), 100)
  }

  const downloadPattern = (format: "png" | "jpg" = "png") => {
    const canvas = canvasRef.current
    if (canvas && hasGenerated) {
      const dataURL = canvas.toDataURL(`image/${format}`, 0.9)
      const link = document.createElement("a")
      link.download = `kolam-${pattern}-${Date.now()}.${format}`
      link.href = dataURL
      link.click()
    }
  }

  useEffect(() => {
    if (hasGenerated) {
      const canvas = canvasRef.current
      if (canvas) {
        const ctx = canvas.getContext("2d")
        if (ctx) {
          drawAuthenticKolam(ctx, canvas.width, canvas.height)
        }
      }
    }
  }, [pattern, complexity, primaryColor, backgroundColor, hasGenerated])

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="sm">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-primary">Kolam Generator</h1>
              <p className="text-sm text-muted-foreground">Create authentic traditional kolam patterns</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5 text-primary" />
                    Pattern Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Kolam Type</label>
                    <Select value={pattern} onValueChange={setPattern}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {patterns.map((p) => (
                          <SelectItem key={p.value} value={p.value}>
                            {p.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Complexity</label>
                    <Select value={complexity} onValueChange={setComplexity}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {complexityOptions.map((c) => (
                          <SelectItem key={c.value} value={c.value}>
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button onClick={generateKolam} disabled={isGenerating} className="w-full">
                      {isGenerating ? (
                        <>
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-2" />
                          Generate
                        </>
                      )}
                    </Button>

                    <Button onClick={generateRandomPattern} variant="outline" className="w-full bg-transparent">
                      <Shuffle className="w-4 h-4 mr-2" />
                      Random
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Color Customization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Traditional Colors</label>
                    <Select
                      onValueChange={(value) => {
                        const scheme = colorSchemes.find((s) => s.name === value)
                        if (scheme) {
                          setPrimaryColor(scheme.primary)
                          setBackgroundColor(scheme.bg)
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose preset" />
                      </SelectTrigger>
                      <SelectContent>
                        {colorSchemes.map((scheme) => (
                          <SelectItem key={scheme.name} value={scheme.name}>
                            {scheme.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium mb-1 block">Pattern Color</label>
                      <input
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="w-full h-8 rounded border cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium mb-1 block">Background</label>
                      <input
                        type="color"
                        value={backgroundColor}
                        onChange={(e) => setBackgroundColor(e.target.value)}
                        className="w-full h-8 rounded border cursor-pointer"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>About This Kolam</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="font-medium">Pattern:</span>
                      <p className="text-muted-foreground mt-1">{patterns.find((p) => p.value === pattern)?.label}</p>
                    </div>
                    <div>
                      <span className="font-medium">Grid Size:</span>
                      <p className="text-muted-foreground mt-1">{getKolamDotPattern(complexity).join(":")} dot ratio</p>
                    </div>
                    <div>
                      <span className="font-medium">Tradition:</span>
                      <p className="text-muted-foreground mt-1">
                        Kolams follow mathematical principles with closed loops, continuous lines, and sacred geometry.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Your Kolam Pattern</CardTitle>
                    {hasGenerated && (
                      <div className="flex gap-2">
                        <Button onClick={() => downloadPattern("png")} variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          PNG
                        </Button>
                        <Button onClick={() => downloadPattern("jpg")} variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          JPG
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="aspect-square bg-white rounded-lg border-2 border-dashed border-border p-4">
                    {hasGenerated ? (
                      <canvas ref={canvasRef} width={500} height={500} className="w-full h-full rounded-lg shadow-sm" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-center">
                        <div>
                          <Sparkles className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-lg font-medium text-muted-foreground">
                            Click "Generate" to create your kolam
                          </p>
                          <p className="text-sm text-muted-foreground mt-2">
                            Authentic patterns based on traditional mathematical algorithms
                          </p>
                        </div>
                      </div>
                    )}
                    {!hasGenerated && <canvas ref={canvasRef} width={500} height={500} className="hidden" />}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
