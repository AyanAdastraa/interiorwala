import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, projectType, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 });
    }

    const contact = await prisma.contact.create({
      data: { name, email, projectType: projectType || null, message },
    });

    return NextResponse.json({ message: 'Thank you for reaching out. We will get back to you shortly.', id: contact.id });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process contact form' }, { status: 500 });
  }
}
