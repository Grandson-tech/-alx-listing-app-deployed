import { Property } from "@/types/Property";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-md">
      <img 
        src={property.image} 
        alt={property.title}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="text-lg font-semibold mb-2">{property.title}</h3>
      <p className="text-gray-600 mb-2">{property.location}</p>
      <p className="text-sm text-gray-500 mb-2">{property.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-green-600">${property.price}/night</span>
        <span className="text-sm text-gray-500">★ {property.rating}</span>
      </div>
    </div>
  );
}
