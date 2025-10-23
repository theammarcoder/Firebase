'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Phone, Home, Receipt } from 'lucide-react';
import { useAuth, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export default function ProfilePage() {
  const { user, isUserLoading } = useAuth();
  const firestore = useFirestore();

  const ordersQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'orders'), orderBy('orderDate', 'desc'));
  }, [firestore, user]);
  
  const { data: orders, isLoading: isLoadingOrders } = useCollection(ordersQuery);

  if (isUserLoading || !user) {
    return <div>Loading profile...</div>;
  }

  const getInitials = (name: string | null | undefined) => {
    return name ? name.split(' ').map((n) => n[0]).join('') : '';
  };

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <h1 className="mb-8 font-headline text-4xl font-bold">My Profile</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} />
                <AvatarFallback>
                  {getInitials(user.displayName)}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="font-headline pt-4">{user.displayName || 'FoodHub User'}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span>{user.email}</span>
              </div>
              {user.phoneNumber && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4" />
                  <span>{user.phoneNumber}</span>
                </div>
              )}
              {/* Add address from firestore user profile if available */}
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
                {isLoadingOrders && <div>Loading orders...</div>}
                {orders && orders.length > 0 ? (
                  orders.map((order) => (
                    <div key={order.id}>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-sm">Order #{order.id.substring(0, 7)}</p>
                          <p className="text-sm text-muted-foreground">{new Date(order.orderDate).toLocaleDateString()}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {order.orderItems.map((i: any) => `${i.quantity}x (Item)`).join(', ')}
                          </p>
                        </div>
                        <div className='text-right'>
                          <p className="font-semibold">${order.totalAmount.toFixed(2)}</p>
                          <Badge
                            variant={
                              order.status === 'Delivered'
                                ? 'secondary'
                                : 'default'
                            }
                            className={`mt-1 ${order.status !== 'Delivered' && 'bg-primary text-primary-foreground'}`}
                          >
                            {order.status || 'Processing'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  !isLoadingOrders && <p>You haven't placed any orders yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
