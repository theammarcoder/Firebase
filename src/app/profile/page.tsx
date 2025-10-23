import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Phone, Home, Receipt } from 'lucide-react';

const mockUser = {
  name: 'Ammar Mazhar',
  email: 'hafiazamaarmazhar757@gmail.com',
  phone: '+1 (555) 123-4567',
  address: '123 Foodie Lane, Flavor Town, USA',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
};

const mockOrders = [
  {
    id: 'ORD-001',
    date: '2023-10-26',
    total: 35.5,
    status: 'Delivered',
    items: '1x Pepperoni Pizza, 2x Coke',
  },
  {
    id: 'ORD-002',
    date: '2023-10-28',
    total: 22.0,
    status: 'Delivered',
    items: '1x Classic Burger, 1x Fries',
  },
  {
    id: 'ORD-003',
    date: '2023-11-01',
    total: 15.75,
    status: 'Processing',
    items: '1x Chocolate Sundae',
  },
];

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <h1 className="mb-8 font-headline text-4xl font-bold">My Profile</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24">
                <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
                <AvatarFallback>
                  {mockUser.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="font-headline pt-4">{mockUser.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span>{mockUser.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4" />
                <span>{mockUser.phone}</span>
              </div>
              <div className="flex items-start gap-3">
                <Home className="mt-1 h-4 w-4 flex-shrink-0" />
                <span>{mockUser.address}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Receipt className="h-6 w-6" /> Order History
              </CardTitle>
              <CardDescription>
                Here are your recent orders.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockOrders.map((order) => (
                  <div key={order.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                        <p className="text-sm text-muted-foreground mt-1">{order.items}</p>
                      </div>
                      <div className='text-right'>
                        <p className="font-semibold">${order.total.toFixed(2)}</p>
                        <Badge
                          variant={
                            order.status === 'Delivered'
                              ? 'secondary'
                              : 'default'
                          }
                          className={`mt-1 ${order.status !== 'Delivered' && 'bg-primary text-primary-foreground'}`}
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
