'use server';

import { redirect } from 'next/navigation';
import type { CartItem } from './lib/types';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { addDoc, collection, getFirestore, setDoc, doc } from 'firebase/firestore';
import { initializeFirebaseServer } from '@/firebase/server';
import { revalidatePath } from 'next/cache';

// This is a server-side only file.
const { firestore, auth } = initializeFirebaseServer();

export async function handleLogin(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  try {
    // Note: This signs the user in on the server, but the client needs to know.
    // The client-side onAuthStateChanged observer will handle the redirect/UI update.
    await signInWithEmailAndPassword(auth, email, password);
  } catch (e: any) {
    console.error('Login failed:', e.message);
    // In a real app, you might redirect back with an error query param.
    // For now, we redirect to login to allow the client to show an error.
    return redirect(`/login?error=${encodeURIComponent(e.message)}`);
  }
  
  redirect('/profile');
}

export async function handleSignup(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Also create a user profile document in Firestore
    await setDoc(doc(firestore, 'users', user.uid), {
      uid: user.uid,
      name: name,
      email: email,
      // Add other fields as needed
    });

  } catch (e: any) {
    console.error('Signup failed:', e.message);
    return redirect(`/signup?error=${encodeURIComponent(e.message)}`);
  }
  
  redirect('/login');
}

export async function handleContactForm(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !subject || !message) {
    return { message: 'All fields are required.', success: false };
  }
  
  try {
    const messagesCollection = collection(firestore, 'contact_messages');
    await addDoc(messagesCollection, {
      name,
      email,
      subject,
      message,
      sentDate: new Date().toISOString(),
    });
  } catch (e) {
    console.error(e);
    return { message: 'Failed to send message.', success: false };
  }
  
  return { message: 'Your message has been sent successfully! We will get back to you soon.', success: true };
}

export async function placeOrder(cartItems: CartItem[], userId: string) {
  if (!userId) {
    // This should ideally not be hit if checks are done on the client, but as a safeguard:
    return redirect('/login');
  }

  if (cartItems.length === 0) {
    return { success: false, message: 'Your cart is empty.' };
  }
  
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) + 5; // +5 for delivery

  try {
    const ordersCollection = collection(firestore, `users/${userId}/orders`);
    await addDoc(ordersCollection, {
      userId: userId,
      orderDate: new Date().toISOString(),
      totalAmount,
      orderItems: cartItems.map(item => ({ foodItemId: item.id, quantity: item.quantity, price: item.price })),
      deliveryAddress: '123 Foodie Lane, Flavor Town, USA' // Placeholder
    });
  } catch (e) {
    console.error(e);
    return { success: false, message: 'Failed to place order.' };
  }
  
  revalidatePath('/profile');
  return { success: true, message: 'Order placed successfully!' };
}

export async function handleLogout() {
  // Client-side will handle actual sign out. This action triggers a redirect.
  redirect('/');
}
