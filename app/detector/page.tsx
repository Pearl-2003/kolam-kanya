"use client"

import type React from "react"

import { useState, useRef } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Upload, Camera, CheckCircle, XCircle, Loader2 } from "lucide-react"

export default function DetectorPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<boolean | null>(null)
  const [hasAnalyzed, setHasAnalyzed] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
        setResult(null)
        setHasAnalyzed(false)
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = async () => {
    if (!selectedImage) return

    setIsAnalyzing(true)

    // Simulate API call to the Colab notebook
    // In real implementation, this would call your detection API
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000)) // Simulate processing time

      // Mock result - in real implementation, this would come from your API
      const mockResult = Math.random() > 0.5 // Random true/false for demo
      setResult(mockResult)
      setHasAnalyzed(true)
    } catch (error) {
      console.error("Analysis failed:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const resetAnalysis = () => {
    setSelectedImage(null)
    setResult(null)
    setHasAnalyzed(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
              <h1 className="text-2xl font-bold text-primary">Kolam Detector</h1>
              <p className="text-sm text-muted-foreground">Discover authentic kolam patterns</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Instructions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-primary" />
                How It Works
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                Upload an image and our AI will analyze it to determine if it contains authentic kolam patterns. Our
                detector recognizes traditional geometric designs, symmetrical patterns, and cultural motifs that define
                genuine kolam art.
              </p>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle>Upload Image</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  {selectedImage ? (
                    <div className="space-y-4">
                      <img
                        src={selectedImage || "/placeholder.svg"}
                        alt="Selected image"
                        className="max-w-full max-h-64 mx-auto rounded-lg shadow-md"
                      />
                      <div className="flex gap-2 justify-center">
                        <Button onClick={resetAnalysis} variant="outline" size="sm">
                          Choose Different Image
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                      <div>
                        <p className="text-lg font-medium">Drop your image here</p>
                        <p className="text-sm text-muted-foreground">or click to browse</p>
                      </div>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>

                {selectedImage && (
                  <Button onClick={analyzeImage} disabled={isAnalyzing} className="w-full" size="lg">
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing Pattern...
                      </>
                    ) : (
                      <>
                        <Camera className="w-4 h-4 mr-2" />
                        Detect Kolam
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Results Section */}
            <Card>
              <CardHeader>
                <CardTitle>Analysis Result</CardTitle>
              </CardHeader>
              <CardContent>
                {!hasAnalyzed && !isAnalyzing && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                      <Camera className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">Upload an image to begin analysis</p>
                  </div>
                )}

                {isAnalyzing && (
                  <div className="text-center py-12">
                    <Loader2 className="w-16 h-16 mx-auto mb-4 animate-spin text-primary" />
                    <p className="text-lg font-medium">Analyzing your image...</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Our AI is examining patterns, symmetry, and cultural authenticity
                    </p>
                  </div>
                )}

                {hasAnalyzed && result !== null && (
                  <div className="text-center py-8">
                    {result ? (
                      <div className="space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-green-600 mb-2">It is a Kolam!</h3>
                          <p className="text-muted-foreground text-pretty">
                            Our AI has detected authentic kolam patterns in your image. The geometric designs and
                            traditional motifs match the characteristics of genuine kolam art.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-full bg-red-100 flex items-center justify-center">
                          <XCircle className="w-8 h-8 text-red-600" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-red-600 mb-2">It is not a Kolam</h3>
                          <p className="text-muted-foreground text-pretty">
                            Our AI could not identify authentic kolam patterns in this image. The design may not contain
                            the traditional geometric structures and cultural elements characteristic of kolam art.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Cultural Information */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>About Kolam Detection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                Our AI detector has been trained to recognize the unique characteristics of authentic kolam patterns:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Geometric symmetry and mathematical precision</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Traditional motifs like lotus, peacock, and sacred symbols</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Continuous line patterns without breaks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Cultural authenticity and regional variations</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
