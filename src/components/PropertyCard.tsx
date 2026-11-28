import { Heart, MapPin, BedDouble, Bath, Maximize2 } from 'lucide-react';
import { Property } from '../types';
import { PropertyImage } from './PropertyImage';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (property: Property) => void;
  layout?: 'grid' | 'list';
}

export function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  onSelect,
  layout = 'grid',
}: PropertyCardProps) {
  const isList = layout === 'list';

  return (
    <article
      className={`group bg-white border border-slate-200/80 rounded-lg overflow-hidden transition-shadow hover:shadow-md ${
        isList ? 'flex flex-col sm:flex-row' : 'flex flex-col'
      }`}
    >
      {/* Image */}
      <div
        onClick={() => onSelect(property)}
        className={`relative overflow-hidden bg-slate-100 cursor-pointer ${
          isList ? 'sm:w-72 md:w-80 shrink-0 aspect-[4/3]' : 'aspect-[4/3] w-full'
        }`}
      >
        <PropertyImage
          src={property.image}
          alt={property.title}
          title={property.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(property.id);
          }}
          aria-label={
            isFavorite
              ? `Remove ${property.title} from saved properties`
              : `Save ${property.title} to favorites`
          }
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            isFavorite
              ? 'bg-[#79B928] text-white'
              : 'bg-white/90 text-slate-700 hover:bg-white'
          }`}
        >
          <Heart
            className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </button>

        {/* Bottom Price Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white pointer-events-none">
          <span className="font-display text-lg font-bold tracking-tight tabular-nums drop-shadow-sm">
            {property.priceLabel}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Unboxed clean metadata with typographic separator */}
          <div className="flex items-center gap-2 text-xs font-medium text-[#5c8f1d] mb-1.5">
            <span>{property.status}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-500">{property.type}</span>
          </div>

          <h3 className="font-display text-lg font-bold text-slate-900 leading-snug mb-1.5">
            <button
              type="button"
              onClick={() => onSelect(property)}
              className="text-left hover:text-[#5c8f1d] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              {property.title}
            </button>
          </h3>

          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 mb-3">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span>{property.address}</span>
          </p>

          {isList && (
            <p className="text-sm text-slate-600 line-clamp-2 mb-3">
              {property.description}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 text-xs text-slate-600 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <BedDouble className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              {property.bedrooms} Bd
            </span>
            <span className="inline-flex items-center gap-1">
              <Bath className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              {property.bathrooms} Ba
            </span>
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              {property.areaSqFt.toLocaleString()} sq ft
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(property)}
            className="text-xs font-semibold text-slate-900 hover:text-[#5c8f1d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Details →
          </button>
        </div>
      </div>
    </article>
  );
}
