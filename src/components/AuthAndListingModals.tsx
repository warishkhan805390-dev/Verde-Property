import { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import {
  Property,
  PropertyStatus,
  PropertyType,
  ServicePillar,
  UserProfile,
} from '../types';
import { LOCATIONS, PROPERTY_TYPES } from '../data/propertiesData';

interface ServiceDetailModalProps {
  service: ServicePillar | null;
  onClose: () => void;
  onContactClick: () => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onContactClick,
}: ServiceDetailModalProps) {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-xl shadow-xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="service-modal-title"
            className="font-display text-xl font-bold text-slate-900"
          >
            {service.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {service.fullDescription}
        </p>

        <ul className="space-y-2.5 pt-2 border-t border-slate-100">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
              <CheckCircle2
                className="w-4 h-4 text-[#79B928] shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onContactClick();
            }}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-[#79B928] hover:bg-[#679f20] rounded-md cursor-pointer"
          >
            Speak With an Advisor
          </button>
        </div>
      </div>
    </div>
  );
}

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

export function AuthModal({ open, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'register' && !name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const displayName =
      mode === 'register' ? name.trim() : email.split('@')[0] || 'Member';
    setError('');
    onSuccess({ name: displayName, email: email.trim() });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-xl shadow-xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2
            id="auth-modal-title"
            className="font-display text-xl font-bold text-slate-900"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              mode === 'register'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600'
            }`}
          >
            Registration
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
              {error}
            </p>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full min-h-[44px] px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full min-h-[44px] px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full min-h-[44px] px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] py-2.5 text-sm font-semibold text-white bg-[#79B928] hover:bg-[#679f20] rounded-md transition-colors cursor-pointer"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}

interface ListPropertyModalProps {
  open: boolean;
  onClose: () => void;
  onAddProperty: (property: Property) => void;
}

export function ListPropertyModal({
  open,
  onClose,
  onAddProperty,
}: ListPropertyModalProps) {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<PropertyStatus>('For Sale');
  const [type, setType] = useState<PropertyType>('Family Home');
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [address, setAddress] = useState('');
  const [price, setPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('3');
  const [bathrooms, setBathrooms] = useState('2');
  const [areaSqFt, setAreaSqFt] = useState('1850');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price);
    if (!title.trim() || !address.trim() || !numericPrice || numericPrice <= 0) {
      setError('Please fill in title, street address, and a valid price.');
      return;
    }

    const imageByType: Record<PropertyType, string> = {
      Commercial: '/src/assets/images/property_glass_tower_1795799340111.jpg',
      Townhouse: '/src/assets/images/property_colorful_townhouses_1795799340750.jpg',
      'Family Home': '/src/assets/images/property_suburban_home_1795799340181.jpg',
      Penthouse: '/src/assets/images/property_penthouse_living_1795799341853.jpg',
      Apartment: '/src/assets/images/hero_modern_kitchen_interior_1795799339199.jpg',
    };

    const newProperty: Property = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      status,
      type,
      location,
      address: `${address.trim()}, ${location}`,
      price: numericPrice,
      priceLabel:
        status === 'For Rent'
          ? `$${numericPrice.toLocaleString()} / mo`
          : `$${numericPrice.toLocaleString()}`,
      bedrooms: Number(bedrooms) || 2,
      bathrooms: Number(bathrooms) || 2,
      areaSqFt: Number(areaSqFt) || 1500,
      yearBuilt: 2025,
      image: imageByType[type],
      description:
        description.trim() ||
        'Newly submitted property listing with modern finishes, generous natural lighting, and verified neighborhood access.',
      amenities: [
        'Verified Title Documentation',
        'High-Speed Fiber Ready',
        'Dedicated Parking Space',
      ],
      agentName: 'Elena Vance',
      agentPhone: '+1-234-567-8912',
    };

    onAddProperty(newProperty);
    setTitle('');
    setAddress('');
    setPrice('');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="list-property-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-xl shadow-xl p-6 space-y-5 my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2
            id="list-property-title"
            className="font-display text-xl font-bold text-slate-900"
          >
            Submit a Property Listing
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
              {error}
            </p>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Property Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Elmwood Garden Residence"
              className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PropertyStatus)}
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md"
              >
                <option value="For Sale">For Sale</option>
                <option value="For Rent">For Rent</option>
                <option value="New Launch">New Launch</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as PropertyType)}
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md"
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Street Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="220 Meadow Lane"
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Price (USD)
              </label>
              <input
                type="number"
                min={100}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder={status === 'For Rent' ? '3200' : '540000'}
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md tabular-nums focus:outline-none focus:border-[#79B928]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Bedrooms
              </label>
              <input
                type="number"
                min={1}
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Bathrooms
              </label>
              <input
                type="number"
                min={1}
                value={bathrooms}
                onChange={(e) => setBathrooms(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Sq Ft
              </label>
              <input
                type="number"
                min={200}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-200 rounded-md tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Highlight natural light, renovations, nearby transit..."
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#79B928] hover:bg-[#679f20] rounded-md cursor-pointer"
            >
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
