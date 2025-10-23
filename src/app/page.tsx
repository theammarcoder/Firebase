import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FoodCard } from "@/components/food/FoodCard";
import { foodItems, categories } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { FoodItem } from "@/lib/types";

export default function Home() {
  const featuredFoods = foodItems.filter((item) => item.featured);
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-banner");

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Crave it? We get it.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Your favorite restaurants and takeaways, delivered to your doorstep.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/menu">Order Now</Link>
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-10 text-center font-headline text-3xl font-bold">
            Explore Categories
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <Link
                href={`/menu?category=${category.id}`}
                key={category.id}
                className="group flex flex-col items-center gap-3 rounded-lg border bg-card p-4 text-card-foreground shadow-sm transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <category.icon className="h-12 w-12 text-primary transition-colors group-hover:text-primary-foreground" />
                <span className="font-headline text-lg font-semibold">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-10 text-center font-headline text-3xl font-bold">
            Featured Dishes
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featuredFoods.map((item: FoodItem) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/menu">View Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
