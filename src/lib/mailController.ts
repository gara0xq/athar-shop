import {
  collection,
  addDoc,
} from 'firebase/firestore';
import { db } from './firebase';

export interface MailModel {
  name: string;
  email: string;
  subject: string;
  description: string;
  createdAt: string;
}

export const sendMail = async (mail: MailModel) => {
  try {
    const mailsCollection = collection(db, 'mails');
    console.log(mail)
    const res = await addDoc(mailsCollection, mail);
    
    console.log(res.id)
    
    return true
  } catch (error) {
    console.error('Error fetching products:', error);
    return false
  }
};
