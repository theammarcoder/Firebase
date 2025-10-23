'use client';

import { Button } from '@/components/ui/button';
import type { Category } from '@/lib/types';
import { cn } from '@/lib/utils';
import { List } from 'lucide-react';

type CategoryTabsProps = {
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: (id: string) => void;
};

export function CategoryTabs({
  categories,
  selectedCategory,
  setSelectedCategory,
}: CategoryTabsProps) {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-2">
      <Button
        variant={selectedCategory === 'all' ? 'default' : 'outline'}
        onClick={() => setSelectedCategory('all')}
        className="rounded-full"
      >
        <List className="mr-2 h-4 w-4" /> All
      </Button>
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? 'default' : 'outline'}
          onClick={() => setSelectedCategory(category.id)}
          className="rounded-full"
        >
          <category.icon className="mr-2 h-4 w-4" />
          {category.name}
        </Button>
      ))}
    </div>
  );
}
