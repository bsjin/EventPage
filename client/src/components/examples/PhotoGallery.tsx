import PhotoGallery from '../PhotoGallery';

export default function PhotoGalleryExample() {
  const photos = [
    { id: '1', url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400', uploadedAt: '2025-11-20' },
    { id: '2', url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400', uploadedAt: '2025-11-20' },
    { id: '3', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400', uploadedAt: '2025-11-20' },
  ];

  return (
    <PhotoGallery
      photos={photos}
      isAdmin={true}
      onUpload={() => console.log('Upload clicked')}
    />
  );
}
