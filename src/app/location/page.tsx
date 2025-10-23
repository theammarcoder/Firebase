import { MapPin } from 'lucide-react';

export default function LocationPage() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center py-24 px-4 text-center">
      <MapPin className="h-24 w-24 text-primary" />
      <h1 className="mt-8 font-headline text-3xl font-bold">
        Select Your Delivery Location
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Our interactive map is coming soon! This feature will allow you to
        pinpoint your exact delivery address for faster and more accurate
        service.
      </p>
      <div className="mt-8 h-96 w-full max-w-4xl rounded-lg bg-muted flex items-center justify-center border-2 border-dashed">
        <p className="text-muted-foreground">Map will be displayed here.</p>
      </div>
    </div>
  );
}
