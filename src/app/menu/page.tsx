'use client';

import { useState } from 'react';
import { FoodCard } from '@/components/food/FoodCard';
import { foodItems, categories } from '@/lib/data';
import type { FoodItem } from '@/lib/types';
import { CategoryTabs } from '@/components/food/CategoryTabs';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredFoodItems =
    selectedCategory === 'all'
      ? foodItems
      : foodItems.filter((item) => item.category === selectedCategory);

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
        setSelectedCategory={setSelectedCategory}
      />

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredFoodItems.map((item: FoodItem) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
