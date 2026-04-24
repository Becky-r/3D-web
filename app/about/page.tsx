import { Card, CardContent } from "@/components/ui/card"
import { Eye, Users, Award, Truck } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About Furniture3D</h1>
          <p className="text-xl max-w-3xl mx-auto">
            We're revolutionizing furniture shopping with cutting-edge 3D technology, making it easier than ever to
            visualize and customize your perfect furniture pieces.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Our Mission</h2>
            <p className="text-lg text-slate-600 mb-8">
              To transform the way people shop for furniture by providing an immersive, interactive 3D experience that
              eliminates uncertainty and enhances confidence in every purchase decision.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Eye className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                <h3 className="font-semibold text-lg mb-2">3D Visualization</h3>
                <p className="text-slate-600">See every detail with our advanced 3D viewing technology</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 mx-auto mb-4 text-green-600" />
                <h3 className="font-semibold text-lg mb-2">Expert Team</h3>
                <p className="text-slate-600">Curated by furniture experts and design professionals</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                <h3 className="font-semibold text-lg mb-2">Premium Quality</h3>
                <p className="text-slate-600">Only the finest materials and craftsmanship</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Truck className="h-12 w-12 mx-auto mb-4 text-orange-600" />
                <h3 className="font-semibold text-lg mb-2">Fast Delivery</h3>
                <p className="text-slate-600">Quick and secure delivery to your doorstep</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Our Story</h2>
            <div className="prose prose-lg mx-auto text-slate-600">
              <p>
                Founded in 2020, Furniture3D emerged from a simple frustration: the difficulty of truly understanding
                how furniture would look and feel in your space before making a purchase. Our founders, a team of
                technology enthusiasts and furniture lovers, set out to solve this problem.
              </p>
              <p>
                By combining advanced 3D modeling technology with carefully curated furniture collections, we've created
                an experience that bridges the gap between online shopping and in-store browsing. Today, we're proud to
                serve thousands of customers who trust us to help them create beautiful, functional spaces.
              </p>
              <p>
                Our commitment to innovation continues as we explore new technologies like augmented reality and
                AI-powered design recommendations, always with the goal of making furniture shopping more intuitive and
                enjoyable.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
