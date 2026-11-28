import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { BLOG_POSTS, TEAM_MEMBERS } from '../data/propertiesData';
import { BlogPost } from '../types';
import { PropertyImage } from './PropertyImage';

export function TeamView({ onContactAdvisor }: { onContactAdvisor: () => void }) {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Advisory <span className="text-[#79B928]">Team</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Work directly with licensed neighborhood specialists covering residential
            acquisitions, commercial leasing, and portfolio management.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="p-6 rounded-lg border border-slate-200/80 bg-white flex flex-col justify-between gap-5"
            >
              <div>
                <div className="w-14 h-14 rounded-lg bg-[#79B928]/15 text-[#5c8f1d] font-display font-bold text-lg flex items-center justify-center mb-4">
                  {member.initials}
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {member.name}
                </h2>
                <p className="text-xs font-medium text-[#5c8f1d] mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {member.bio}
                </p>
                <div className="text-xs text-slate-500 space-y-1 tabular-nums">
                  <div>
                    <span className="font-medium text-slate-700">Focus:</span>{' '}
                    {member.specialty}
                  </div>
                  <div>
                    {member.experienceYears} years experience ·{' '}
                    {member.dealsClosed} closed deals
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <a
                  href={`tel:${member.phone}`}
                  className="flex items-center gap-2 text-xs text-slate-600 hover:text-slate-900 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#79B928]" aria-hidden="true" />
                  <span>{member.phone}</span>
                </a>
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-xs text-slate-600 hover:text-slate-900 truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#79B928]" aria-hidden="true" />
                  <span className="truncate">{member.email}</span>
                </a>
                <button
                  type="button"
                  onClick={onContactAdvisor}
                  className="w-full mt-2 min-h-[40px] py-2 px-3 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogView() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (selectedPost) {
    return (
      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setSelectedPost(null)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all articles</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
            <span className="font-medium text-[#5c8f1d]">{selectedPost.category}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedPost.date}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedPost.readTime}</span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4 text-balance">
            {selectedPost.title}
          </h1>

          <p className="text-sm text-slate-500 mb-6">By {selectedPost.author}</p>

          <div className="aspect-[16/9] rounded-lg overflow-hidden mb-8 bg-slate-100">
            <PropertyImage
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-5 text-base text-slate-700 leading-relaxed">
            {selectedPost.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Market <span className="text-[#79B928]">Journal</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Practical guides on inspection readiness, neighborhood valuation, and
            architectural fundamentals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="rounded-lg border border-slate-200/80 overflow-hidden bg-white flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => setSelectedPost(post)}
                  className="aspect-[4/3] bg-slate-100 cursor-pointer overflow-hidden"
                >
                  <PropertyImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-medium text-[#5c8f1d]">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-slate-900 mb-2 leading-snug">
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="text-left hover:text-[#5c8f1d] transition-colors cursor-pointer"
                    >
                      {post.title}
                    </button>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="text-xs font-bold uppercase tracking-wider text-slate-900 hover:text-[#5c8f1d] cursor-pointer"
                >
                  Read Article →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Buying a Property');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please include a brief note about your inquiry.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                Contact <span className="text-[#79B928]">Our Office</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600">
                Have questions about a listing, financing estimate, or property
                management? Reach our advisory desk directly.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-slate-200/80 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-[#79B928] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-semibold text-slate-900">Main Brokerage</div>
                  <div className="text-slate-600">
                    420 Market Street, Suite 300, Downtown District
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone
                  className="w-5 h-5 text-[#79B928] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-semibold text-slate-900">Phone Desk</div>
                  <div className="text-slate-600 tabular-nums">+1-234-567-8901</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail
                  className="w-5 h-5 text-[#79B928] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-semibold text-slate-900">Email</div>
                  <div className="text-slate-600">hello@verdeproperty.com</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock
                  className="w-5 h-5 text-[#79B928] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-semibold text-slate-900">Hours</div>
                  <div className="text-slate-600">
                    Monday – Saturday · 9:00 AM – 6:30 PM
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-lg border border-slate-200 bg-[#F8F9FA]">
              {sent ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2
                    className="w-12 h-12 text-[#79B928] mx-auto"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Message Sent
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, {name}. An advisor from our {topic.toLowerCase()} desk
                    will respond to {email} within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setMessage('');
                    }}
                    className="px-4 py-2 text-xs font-semibold text-[#5c8f1d] hover:underline cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Send an Inquiry
                  </h2>

                  {error && (
                    <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Inquiry Topic
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
                    >
                      <option value="Buying a Property">Buying a Property</option>
                      <option value="Renting / Leasing">Renting / Leasing</option>
                      <option value="Selling or Listing">Selling or Listing</option>
                      <option value="Property Management">Property Management</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the neighborhood, budget, or timeline you have in mind..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#79B928] hover:bg-[#679f20] rounded-md transition-colors cursor-pointer"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
