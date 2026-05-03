import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: 'No file received.' }, { status: 400 });
    }

    const buffer = await file.arrayBuffer();
    const base64String = Buffer.from(buffer).toString('base64');
    const mimeType = file.type;
    const dataURI = `data:${mimeType};base64,${base64String}`;
    
    const resourceType = mimeType.startsWith('video/') ? 'video' : 'image';

    const uploadResponse = await cloudinary.uploader.upload(dataURI, {
      resource_type: resourceType,
      folder: 'aura_interior',
    });

    return NextResponse.json({ 
      url: uploadResponse.secure_url, 
      public_id: uploadResponse.public_id,
      type: resourceType
    });
  } catch (error) {
    console.error('Upload Error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
