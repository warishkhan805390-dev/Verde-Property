import { Home, ShieldCheck, Building2, Handshake } from 'lucide-react';
import { SERVICE_PILLARS } from '../data/propertiesData';
import { ServicePillar } from '../types';

interface ServicePillarsProps {
  onReadMore: (service: ServicePillar) => void;
}

function ServiceIcon({ name }: { name: ServicePillar['iconName'] }) {
  switch (name) {
    case 'home':
      return <Home className="w-5 h-5" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'building':
      return <Building2 className="w-5 h-5" aria-hidden="true" />;
    case 'handshake':
      return <Handshake className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ServicePillars({ onReadMore }: ServicePillarsProps) {
  return (
    <section
      id="services"
      aria-label="Core property services"
      className="bg-[#F8F9FA] py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
          {SERVICE_PILLARS.map((service) => (
            <div key={service.id} className="flex flex-col items-start">
              <div className="w-12 h-12 rounded-md bg-[#79B928] text-white flex items-center justify-center mb-5 shadow-xs">
                <ServiceIcon name={service.iconName} />
              </div>

              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 mb-2.5">
                {service.title}
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                {service.shortDescription}
              </p>

              <button
                type="button"
                onClick={() => onReadMore(service)}
                className="text-xs font-bold uppercase tracking-wider text-slate-900 hover:text-[#5c8f1d] transition-colors cursor-pointer py-1 focus-visible:outline-none focus-visible:underline"
              >
                Read More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
