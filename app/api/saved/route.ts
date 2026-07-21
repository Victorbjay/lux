import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, deleteDoc, doc, query, where } from 'firebase/firestore';

const SAVED_COLLECTION = 'savedItems';

export async function GET() {
  try {
    const q = query(collection(db, SAVED_COLLECTION));
    const querySnapshot = await getDocs(q);
    const savedItems = querySnapshot.docs.map(document => ({ ...document.data(), docId: document.id }));
    return NextResponse.json(savedItems);
  } catch (error) {
    console.error('Error fetching saved items', error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const item = await request.json();
    
    // Check if it already exists to prevent duplicates
    const q = query(collection(db, SAVED_COLLECTION), where("id", "==", item.id));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      await addDoc(collection(db, SAVED_COLLECTION), item);
    }
    
    // Return the updated list
    const updatedDocs = await getDocs(collection(db, SAVED_COLLECTION));
    const savedItems = updatedDocs.docs.map(document => ({ ...document.data(), docId: document.id }));
    return NextResponse.json(savedItems);
  } catch (error) {
    console.error('Error saving item', error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id'); // this is the product ID, not docId
    
    if (id) {
      const q = query(collection(db, SAVED_COLLECTION), where("id", "==", id));
      const querySnapshot = await getDocs(q);
      
      // Delete all matches (should just be one)
      for (const document of querySnapshot.docs) {
        await deleteDoc(doc(db, SAVED_COLLECTION, document.id));
      }
    }
    
    // Return updated list
    const updatedDocs = await getDocs(collection(db, SAVED_COLLECTION));
    const savedItems = updatedDocs.docs.map(document => ({ ...document.data(), docId: document.id }));
    return NextResponse.json(savedItems);
  } catch (error) {
    console.error('Error deleting item', error);
    return NextResponse.json([], { status: 500 });
  }
}
