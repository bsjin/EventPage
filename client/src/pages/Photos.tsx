import { useState } from "react";
import PhotoGallery from "@/components/PhotoGallery";

export default function Photos() {
  const [photos] = useState([
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
      uploadedAt: "2025-11-20",
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800",
      uploadedAt: "2025-11-20",
    },
    {
      id: "3",
      url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
      uploadedAt: "2025-11-20",
    },
    {
      id: "4",
      url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800",
      uploadedAt: "2025-11-20",
    },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">행사 사진</h1>
        <PhotoGallery
          photos={photos}
          isAdmin={false}
          onUpload={() => console.log("Upload photo")}
        />
      </div>
    </div>
  );
}
