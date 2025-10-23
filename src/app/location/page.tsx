
import { MapPin } from 'lucide-react';

export default function LocationPage() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center py-24 px-4 text-center">
      <MapPin className="h-24 w-24 text-primary" />
      <h1 className="mt-8 font-headline text-3xl font-bold">
        Our Location
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Find us at our main branch in Lahore. We look forward to serving you!
      </p>
      <div className="mt-8 w-full max-w-4xl overflow-hidden rounded-lg border shadow-lg">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.0660297535433!2d74.30540157469409!3d31.46736974976033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919010029ce9ff7%3A0xc74d34434703816!2sCheezious%20-%20Akbar%20Chowk!5e0!3m2!1sen!2s!4v1761206734517!5m2!1sen!2s"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
