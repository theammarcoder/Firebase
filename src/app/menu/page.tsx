'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { FoodCard } from '@/components/food/FoodCard';
import { foodItems, categories } from '@/lib/data';
import type { FoodItem } from '@/lib/types';
import { CategoryTabs } from '@/components/food/CategoryTabs';

function MenuContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    const categoryFromURL = searchParams.get('category') || 'all';
    if (categoryFromURL !== selectedCategory) {
      setSelectedCategory(categoryFromURL);
    }
  }, [searchParams, selectedCategory]);

  const filteredFoodItems =
    selectedCategory === 'all'
      ? foodItems
      : foodItems.filter((item) => item.category === selectedCategory);

  const handleSetSelectedCategory = (category: string) => {
    setSelectedCategory(category);
    // You might want to update the URL here as well, but it's not required by the prompt
    // window.history.pushState(null, '', `?category=${category}`);
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold">Our Menu</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Discover a world of flavors, from classic comfort foods to exotic new tastes.
        </p>
      </div>

      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={handleSetSelectedCategory}
      />

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredFoodItems.map((item: FoodItem) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MenuContent />
    </Suspense>
  );
}
