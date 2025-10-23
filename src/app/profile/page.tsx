'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Phone, Home, Receipt, Edit, Loader } from 'lucide-react';
import { useAuth, useCollection, useDoc, useMemoFirebase, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { updateProfile } from 'firebase/auth';

export default function ProfilePage() {
  const { user, isUserLoading, auth } = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const ordersQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'orders'), orderBy('orderDate', 'desc'));
  }, [firestore, user]);
  
  const { data: orders, isLoading: isLoadingOrders } = useCollection(ordersQuery);

  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name || user?.displayName || '');
      setAddress(userProfile.address || '');
      setPhoneNumber(userProfile.phoneNumber || '');
    } else if (user) {
      setName(user.displayName || '');
    }
  }, [userProfile, user]);

  const handleSaveProfile = async () => {
    if (!user || !userDocRef || !auth?.currentUser) return;
    setIsSaving(true);
    try {
      // Update Firestore
      setDocumentNonBlocking(userDocRef, {
        name,
        address,
        phoneNumber,
      }, { merge: true });

      // Update Firebase Auth profile
      if (auth.currentUser.displayName !== name) {
        await updateProfile(auth.currentUser, { displayName: name });
      }

      toast({
        title: 'Profile Updated',
        description: 'Your profile has been successfully updated.',
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast({
        title: 'Update Failed',
        description: 'There was an error updating your profile.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const getInitials = (nameStr: string | null | undefined) => {
    return nameStr ? nameStr.split(' ').map((n) => n[0]).join('').toUpperCase() : '';
  };

  if (isUserLoading || (user && isProfileLoading)) {
    return (
      <div className="container mx-auto flex h-full flex-col items-center justify-center py-24 px-4 text-center">
        <Loader className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading profile...</p>
      </div>
    );
  }
  
  if (!user) {
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <p className="font-headline text-2xl">Please log in to view your profile.</p>
        <Button asChild className="mt-4">
          <a href="/login">Login</a>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-headline text-4xl font-bold">My Profile</h1>
        <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
          <Edit className="mr-2 h-4 w-4" />
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 text-4xl">
                <AvatarImage src={user.photoURL || undefined} alt={name || 'User'} />
                <AvatarFallback>
                  {getInitials(name)}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="font-headline pt-4">{name || 'FoodHub User'}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
                {isEditing ? (
                  <div className="space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 flex-shrink-0" />
                        <span className='truncate'>{user.email}</span>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="Your phone number" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Your delivery address" />
                      </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 flex-shrink-0" />
                      <span className='truncate'>{user.email}</span>
                    </div>
                    {phoneNumber && (
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 flex-shrink-0" />
                        <span>{phoneNumber}</span>
                      </div>
                    )}
                    {address && (
                      <div className="flex items-start gap-3">
                        <Home className="h-4 w-4 flex-shrink-0 mt-1" />
                        <span>{address}</span>
                      </div>
                    )}
                  </>
                )}
            </CardContent>
            {isEditing && (
              <CardFooter>
                 <Button className="w-full" onClick={handleSaveProfile} disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardFooter>
            )}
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
                            {order.orderItems.map((i: any) => `${i.quantity}x ${i.name}`).join(', ')}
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
