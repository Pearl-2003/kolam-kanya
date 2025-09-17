import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, Sparkles, Heart, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="absolute inset-0 bg-[url('/traditional-kolam-pattern-geometric-design.jpg')] bg-cover bg-center opacity-5"></div>
        <div className="relative container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Kolam Kanya
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
            Preserving Tradition, Inspiring Creation
          </p>
          <p className="text-lg text-foreground/80 text-pretty mb-12 max-w-2xl mx-auto leading-relaxed">
            Discover the ancient art of kolam through modern technology. Our platform helps you detect authentic kolam
            patterns and generate new designs while honoring this sacred South Indian tradition.
          </p>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-16">
            <Link href="/detector" className="group">
              <Card className="h-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:bg-accent hover:text-accent-foreground cursor-pointer border-2 hover:border-accent">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 group-hover:bg-accent-foreground/10 flex items-center justify-center transition-colors">
                    <Search className="w-8 h-8 text-primary group-hover:text-accent-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Kolam Detector</h3>
                  <p className="text-muted-foreground group-hover:text-accent-foreground/80 text-pretty leading-relaxed">
                    Upload an image and discover if it contains authentic kolam patterns. Our AI recognizes traditional
                    designs and validates cultural authenticity.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/generator" className="group">
              <Card className="h-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:bg-accent hover:text-accent-foreground cursor-pointer border-2 hover:border-accent">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 group-hover:bg-accent-foreground/10 flex items-center justify-center transition-colors">
                    <Sparkles className="w-8 h-8 text-primary group-hover:text-accent-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Kolam Generator</h3>
                  <p className="text-muted-foreground group-hover:text-accent-foreground/80 text-pretty leading-relaxed">
                    Create beautiful kolam patterns with our intelligent generator. Explore traditional motifs and
                    design your own sacred geometric art.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Cultural Heritage Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-balance mb-6">Preserving Sacred Art</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed">
              Kolam is more than art—it's a spiritual practice, a daily ritual that connects us to our ancestors and the
              divine geometry of nature.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Cultural Heritage</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                Every morning, millions of women across South India create these intricate patterns, continuing a
                tradition thousands of years old.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Sacred Geometry</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                Kolam patterns embody mathematical principles and spiritual symbolism, representing the
                interconnectedness of all life.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Community Bond</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                Through kolam, communities share knowledge, celebrate festivals, and maintain cultural identity across
                generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-balance mb-6">Join Our Cultural Mission</h2>
          <p className="text-xl text-primary-foreground/90 text-pretty mb-8 max-w-2xl mx-auto leading-relaxed">
            Help us preserve and celebrate the beautiful tradition of kolam art for future generations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8">
              <Link href="/detector">Try Detector</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Link href="/generator">Create Kolam</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4 text-primary">Kolam Kanya</h3>
          <p className="text-muted-foreground text-pretty mb-6 max-w-md mx-auto">
            Bridging ancient wisdom with modern technology to preserve our cultural heritage.
          </p>
          <p className="text-sm text-muted-foreground">© 2024 Kolam Kanya. Honoring tradition through innovation.</p>
        </div>
      </footer>
    </div>
  )
}
