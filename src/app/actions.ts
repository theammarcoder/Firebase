'use server';

import { redirect } from 'next/navigation';
import type { CartItem } from './lib/types';

// Simulate sending an email
const sendEmail = (to: string, subject: string, body: string) => {
  console.log('--- Sending Email ---');
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(`Body: ${body}`);
  console.log('---------------------');
};

export async function handleLogin(formData: FormData) {
  const email = formData.get('email') as string;
  console.log(`User logged in with email: ${email}`);

  // Simulate sending confirmation emails
  sendEmail(
    email,
    'Login Confirmation - FoodHub',
    'You have successfully logged into your FoodHub account.'
  );
  sendEmail(
    'hafiazamaarmazhar757@gmail.com',
    'User Logged In',
    `User with email ${email} has just logged in.`
  );
  
  // In a real app, you would set a cookie or session here
  
  redirect('/profile');
}

export async function handleSignup(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  console.log(`New user signed up: ${name} (${email})`);

  // Simulate creating a user in the database
  
  redirect('/login');
}

export async function handleContactForm(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { message: 'All fields are required.', success: false };
  }

  // Simulate sending email to admin
  sendEmail(
    'hafiazamaarmazhar75-7@gmail.com',
    `New Contact Message from ${name}`,
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );
  
  return { message: 'Your message has been sent successfully! We will get back to you soon.', success: true };
}

export async function placeOrder(cartItems: CartItem[]) {
  if (cartItems.length === 0) {
    return { success: false, message: 'Your cart is empty.' };
  }
  
  const orderDetails = cartItems.map(item => `${item.quantity}x ${item.name}`).join('\n');
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) + 5; // +5 for delivery

  // Simulate saving order to database
  console.log('--- Placing Order ---');
  console.log(orderDetails);
  console.log(`Total: $${total.toFixed(2)}`);
  console.log('---------------------');

  // Simulate sending confirmation emails
  const userEmail = "customer@example.com"; // In a real app, get this from session
  sendEmail(
    userEmail,
    'Your FoodHub Order Confirmation',
    `Thank you for your order!\n\nOrder Details:\n${orderDetails}\n\nTotal: $${total.toFixed(2)}`
  );
  sendEmail(
    'hafiazamaarmazhar757@gmail.com',
    'New Order Placed',
    `A new order has been placed.\n\nOrder Details:\n${orderDetails}\n\nTotal: $${total.toFixed(2)}`
  );
  
  return { success: true, message: 'Order placed successfully!' };
}
