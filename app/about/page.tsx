import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Users, Sparkles } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              About Kolam Kanya
            </h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
              Preserving the sacred art of kolam through technology and cultural appreciation
            </p>
          </div>

          {/* Mission */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                Kolam Kanya is dedicated to preserving and celebrating the ancient South Indian art form of kolam.
                Through innovative technology, we aim to bridge the gap between traditional cultural practices and
                modern digital tools, ensuring this sacred art continues to inspire future generations.
              </p>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                Our platform serves as both an educational resource and a creative tool, helping people worldwide
                discover, understand, and create authentic kolam patterns while honoring their cultural significance.
              </p>
            </CardContent>
          </Card>

          {/* The Art of Kolam */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                The Art of Kolam
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Sacred Tradition</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                    Kolam is a form of drawing that is drawn by using rice flour, chalk powder, or white rock powder,
                    often using one's fingers. It is a daily ritual practiced by millions of women across South India,
                    particularly in Tamil Nadu.
                  </p>
                  <p className="text-muted-foreground text-pretty leading-relaxed">
                    These intricate patterns are created at dawn in front of homes, temples, and public spaces, serving
                    as both decoration and spiritual practice.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Cultural Significance</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                    Beyond their aesthetic beauty, kolam patterns carry deep spiritual and cultural meanings. They
                    represent prosperity, welcome guests, ward off evil, and connect the physical world with the divine.
                  </p>
                  <p className="text-muted-foreground text-pretty leading-relaxed">
                    The geometric patterns embody mathematical principles and cosmic harmony, reflecting the
                    interconnectedness of all life and the cyclical nature of existence.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Kolam Detector</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                  Our AI-powered detector analyzes images to identify authentic kolam patterns, helping preserve the
                  integrity of this traditional art form by distinguishing genuine designs from modern interpretations.
                </p>
                <Button asChild variant="outline">
                  <Link href="/detector">Try Detector</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Kolam Generator</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                  Create beautiful kolam patterns using traditional motifs and sacred geometry. Our generator respects
                  cultural authenticity while providing tools for creative exploration and learning.
                </p>
                <Button asChild variant="outline">
                  <Link href="/generator">Create Kolam</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Cultural Impact */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Cultural Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                In today's rapidly modernizing world, traditional practices like kolam face the risk of being forgotten.
                Urbanization, changing lifestyles, and the digital age have reduced the daily practice of creating kolam
                in many communities.
              </p>
              <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                Kolam Kanya addresses this challenge by making the art form accessible through technology, educating
                people about its significance, and providing tools to continue the tradition in new ways. We believe
                that preserving cultural heritage requires both honoring the past and embracing innovation.
              </p>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                By documenting patterns, teaching their meanings, and enabling digital creation, we ensure that the
                wisdom and beauty of kolam art continues to inspire and connect communities across the globe.
              </p>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-muted-foreground text-pretty mb-6 max-w-2xl mx-auto leading-relaxed">
              Help us preserve this beautiful tradition for future generations. Explore, learn, and create with respect
              for the cultural heritage of kolam art.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/detector">Detect Kolam</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/generator">Generate Pattern</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
