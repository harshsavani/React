import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Heart, Users, Sparkles, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">About Sweet Scoops</h1>
            <p className="text-xl text-muted-foreground">
              Crafting happiness, one scoop at a time since 2020
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 p-8 mb-8">
              <h2 className="text-2xl font-bold mb-4">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed">
                Sweet Scoops was born from a simple passion: creating the perfect ice cream experience. 
                What started as a small family recipe book has blossomed into a beloved ice cream shop 
                serving thousands of happy customers. We believe in using only the finest natural ingredients, 
                supporting local farmers, and crafting each batch with love and care.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 my-12">
              <div className="p-6 rounded-2xl bg-card border space-y-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Made with Love</h3>
                <p className="text-muted-foreground">
                  Every scoop is handcrafted by our passionate team of ice cream artisans 
                  who put their heart into every batch.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-card border space-y-3">
                <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold">Premium Ingredients</h3>
                <p className="text-muted-foreground">
                  We source only the finest natural ingredients, from locally-sourced dairy 
                  to exotic flavors from around the world.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-card border space-y-3">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Community Focused</h3>
                <p className="text-muted-foreground">
                  We're proud to be part of the local community, supporting local businesses 
                  and giving back whenever we can.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-card border space-y-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Award Winning</h3>
                <p className="text-muted-foreground">
                  Recognized for excellence in taste and quality, our ice cream has won 
                  multiple local and regional awards.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-secondary/10 to-accent/10 p-8">
              <h2 className="text-2xl font-bold mb-4">Our Promise</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At Sweet Scoops, we promise to deliver more than just ice cream. We deliver experiences, 
                memories, and moments of pure joy. Whether you're celebrating a special occasion or just 
                treating yourself, we're here to make every moment sweeter.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We're committed to sustainability, quality, and innovation. Our menu is constantly evolving 
                with seasonal flavors and creative combinations, but our commitment to excellence remains constant.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
