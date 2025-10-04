import { Property } from "@/types/Property";
import ReviewSection from "./ReviewSection";

interface PropertyDetailProps {
  property: Property;
}

export default function PropertyDetail({ property }: PropertyDetailProps) {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-96 object-cover rounded-lg mb-6"
        />
        <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
        <p className="text-gray-600 text-lg mb-4">{property.location}</p>
        <p className="text-gray-700 mb-6">{property.description}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="font-semibold mb-2">Property Details</h3>
            <p>Bedrooms: {property.bedrooms || 'N/A'}</p>
            <p>Bathrooms: {property.bathrooms || 'N/A'}</p>
            <p>Max Guests: {property.maxGuests || 'N/A'}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Amenities</h3>
            <ul className="list-disc list-inside">
              {property.amenities?.map((amenity, index) => (
                <li key={index}>{amenity}</li>
              )) || <li>No amenities listed</li>}
            </ul>
          </div>
        </div>
        
        <div className="flex justify-between items-center mb-8">
          <span className="text-3xl font-bold text-green-600">${property.price}/night</span>
          <span className="text-lg">★ {property.rating}</span>
        </div>
      </div>
      
      <ReviewSection propertyId={property.id} />
    </div>
  );
}
