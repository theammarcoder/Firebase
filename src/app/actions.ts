'use server';

import { addDoc, collection } from 'firebase/firestore';
import { initializeFirebaseServer } from '@/firebase/server';

// This is a server-side only file.
const { firestore } = initializeFirebaseServer();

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
