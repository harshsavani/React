import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, IceCreamCone, Sparkles, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-icecream.jpg";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import ProductCard from "@/components/ProductCard";

const Home = () => {
  const { data: featuredProducts } = useQuery({
    queryKey: ["featured-products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .limit(3);
      
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />
        <div className="container mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">Premium Ice Cream Shop</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Life's Too Short for
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Boring Ice Cream 🍦
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-md">
                Welcome to your happy place! We're whipping up small-batch magic with 
                real ingredients, wild flavors, and zero boring vibes. Every scoop is 
                a mini celebration in a cone! 🎉
              </p>
              
              <div className="flex gap-4">
                <Link to="/products">
                  <Button size="lg" className="group">
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
              <img
                src={heroImage}
                alt="Delicious ice cream"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center space-y-3 p-6 rounded-2xl bg-card hover:shadow-lg transition-shadow">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <IceCreamCone className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-xl">Outrageously Fresh</h3>
              <p className="text-muted-foreground">
                Made daily with real ingredients you can actually pronounce ✨
              </p>
            </div>
            
            <div className="text-center space-y-3 p-6 rounded-2xl bg-card hover:shadow-lg transition-shadow">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                <Heart className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold text-xl">Crafted with Obsession</h3>
              <p className="text-muted-foreground">
                Our ice cream wizards take this stuff seriously (in the fun way) 💖
              </p>
            </div>
            
            <div className="text-center space-y-3 p-6 rounded-2xl bg-card hover:shadow-lg transition-shadow">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                <Sparkles className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-xl">Flavor Adventures</h3>
              <p className="text-muted-foreground">
                From classic crush to "wait, WHAT?" — we've got your taste buds covered 🌈
              </p>
            </div>
          </div>

          {featuredProducts && featuredProducts.length > 0 && (
            <div className="space-y-8">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">Fan Favorites 🌟</h2>
                <p className="text-muted-foreground">The scoops that keep our freezers empty and our hearts full</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    description={product.description || ""}
                    price={Number(product.price)}
                    imageUrl={product.image_url || ""}
                  />
                ))}
              </div>
              
              <div className="text-center">
                <Link to="/products">
                  <Button size="lg" variant="outline">
                    View All Products
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;
