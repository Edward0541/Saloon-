import React, { useMemo, useState } from 'react';
import { Search, MapPin, Star, Calendar, MessageCircle, Bell, Wallet, User, Home, Briefcase, Settings, Heart, Clock, ShieldCheck, Menu, X, ChevronRight } from 'lucide-react';

const services = [
  { id: 1, name: 'Braiding', price: 'From GHS 120', rating: '4.8', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'Makeup', price: 'From GHS 180', rating: '4.9', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Nails', price: 'From GHS 90', rating: '4.7', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Barbing', price: 'From GHS 60', rating: '4.8', image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80' },
];

const providers = [
  {
    id: 1,
    name: 'Ama Beauty Studio',
    specialty: 'Braids • Home Service',
    rating: '4.9',
    location: 'East Legon, Accra',
    price: 'GHS 150',
    verified: true,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Glow by Mena',
    specialty: 'Makeup • Bridal Looks',
    rating: '4.8',
    location: 'Osu, Accra',
    price: 'GHS 220',
    verified: true,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'TrimHub Barber',
    specialty: 'Fades • Grooming',
    rating: '4.7',
    location: 'Tema Community 1',
    price: 'GHS 80',
    verified: true,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Nail Loft GH',
    specialty: 'Gel Nails • Pedicure',
    rating: '4.8',
    location: 'Airport, Accra',
    price: 'GHS 110',
    verified: false,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
  },
];

const clientBookings = [
  { id: 1, service: 'Soft Glam Makeup', provider: 'Glow by Mena', date: 'Fri, 10:30 AM', status: 'Confirmed', amount: 'GHS 220' },
  { id: 2, service: 'Knotless Braids', provider: 'Ama Beauty Studio', date: 'Mon, 2:00 PM', status: 'Pending', amount: 'GHS 150' },
  { id: 3, service: 'Classic Manicure', provider: 'Nail Loft GH', date: 'Mar 26, 5:00 PM', status: 'Completed', amount: 'GHS 95' },
];

const messages = [
  { id: 1, name: 'Ama Beauty Studio', text: 'Hi, please come with washed hair for the style.', time: '2 min ago' },
  { id: 2, name: 'Glow by Mena', text: 'Your booking is confirmed for Friday.', time: '1 hr ago' },
  { id: 3, name: 'Support', text: 'Your payment was successful.', time: 'Yesterday' },
];

const providerStats = [
  { label: 'Bookings', value: '128' },
  { label: 'Revenue', value: 'GHS 14.2k' },
  { label: 'Repeat Clients', value: '42' },
  { label: 'Rating', value: '4.9' },
];

const adminStats = [
  { label: 'Users', value: '12,480' },
  { label: 'Providers', value: '1,230' },
  { label: 'Bookings', value: '8,942' },
  { label: 'Revenue', value: 'GHS 312k' },
];

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function ScreenWrapper({ title, subtitle, right, children }) {
  return (
    <section className="rounded-[2rem] bg-white p-5 shadow-sm md:p-6">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function ServiceCard({ service }) {
  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-sm">
      <img src={service.image} alt={service.name} className="h-44 w-full object-cover" />
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-slate-900">{service.name}</h3>
          <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-600">★ {service.rating}</span>
        </div>
        <p className="mt-2 text-sm text-slate-500">{service.price}</p>
        <button className="mt-4 w-full rounded-2xl bg-slate-900 py-3 text-sm font-semibold text-white">Book now</button>
      </div>
    </div>
  );
}

function ProviderCard({ provider }) {
  return (
    <div className="rounded-[1.5rem] border border-slate-100 p-4">
      <div className="flex gap-4">
        <img src={provider.image} alt={provider.name} className="h-16 w-16 rounded-2xl object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-slate-900">{provider.name}</h3>
            {provider.verified ? (
              <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">Verified</span>
            ) : null}
          </div>
          <p className="text-sm text-slate-600">{provider.specialty}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="flex items-center gap-1"><MapPin size={14} />{provider.location}</span>
            <span className="flex items-center gap-1"><Star size={14} />{provider.rating}</span>
            <span>{provider.price}</span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex gap-3">
        <button className="flex-1 rounded-2xl bg-rose-500 py-3 text-sm font-semibold text-white">View profile</button>
        <button className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">Message</button>
      </div>
    </div>
  );
}

function BookingCard({ booking }) {
  return (
    <div className="rounded-[1.5rem] border border-slate-100 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{booking.service}</h3>
          <p className="text-sm text-slate-600">{booking.provider}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="flex items-center gap-1"><Calendar size={14} />{booking.date}</span>
            <span>{booking.amount}</span>
          </div>
        </div>
        <span className={cn(
          'rounded-full px-3 py-1 text-xs font-semibold',
          booking.status === 'Confirmed' && 'bg-emerald-50 text-emerald-600',
          booking.status === 'Pending' && 'bg-amber-50 text-amber-600',
          booking.status === 'Completed' && 'bg-slate-100 text-slate-600'
        )}>{booking.status}</span>
      </div>
    </div>
  );
}

function LandingPage({ setCurrentScreen }) {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-[2rem] bg-white p-6 shadow-sm lg:col-span-8">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600">Discover • Book • Glow</span>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">Beauty services made simple for clients and providers.</h1>
              <p className="mt-4 max-w-xl text-base text-slate-600">Search trusted beauty professionals, check prices, book appointments, pay securely, and manage your beauty routine from one platform.</p>
              <div className="mt-6 grid gap-3 md:grid-cols-4">
                <div className="relative md:col-span-2">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input className="w-full rounded-2xl border border-slate-200 py-3 pl-11 pr-4" placeholder="Search service or stylist" />
                </div>
                <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Location" />
                <button className="rounded-2xl bg-rose-500 px-4 py-3 font-semibold text-white">Search</button>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-sm">
                {['Home Service', 'Top Rated', 'Open Now', 'Bridal', 'Affordable'].map((tag) => (
                  <span key={tag} className="rounded-full border border-slate-200 px-3 py-2 text-slate-600">{tag}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => setCurrentScreen('client-home')} className="rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">Explore client app</button>
                <button onClick={() => setCurrentScreen('provider-dashboard')} className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-700">View provider dashboard</button>
              </div>
            </div>
            <div className="rounded-[2rem] bg-gradient-to-br from-rose-100 to-pink-100 p-4">
              <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=80" alt="Beauty professional styling client" className="h-[360px] w-full rounded-[1.5rem] object-cover shadow-md" />
            </div>
          </div>
        </section>

        <aside className="rounded-[2rem] bg-slate-900 p-6 text-white shadow-sm lg:col-span-4">
          <p className="text-sm text-rose-200">Quick preview</p>
          <h3 className="mt-2 text-2xl font-bold">Everything your platform needs</h3>
          <div className="mt-6 space-y-3">
            {[
              'Client home and booking flow',
              'Provider dashboard and calendar',
              'Messages and notifications',
              'Wallet and payments',
              'Admin monitoring panel',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                <ShieldCheck size={18} className="text-rose-200" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <ScreenWrapper title="Popular services" subtitle="A sample homepage section for the client side.">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
      </ScreenWrapper>
    </div>
  );
}

function ClientHome() {
  return (
    <div className="space-y-6">
      <ScreenWrapper
        title="Client home"
        subtitle="Browse categories, discover top providers, and continue your booking flow."
        right={<button className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Book a service</button>}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="grid gap-4 md:grid-cols-4">
              {['Braids', 'Makeup', 'Nails', 'Barbing'].map((cat) => (
                <button key={cat} className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-4 text-left text-sm font-semibold text-slate-700 hover:bg-rose-50">{cat}</button>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {providers.slice(0, 4).map((provider) => <ProviderCard key={provider.id} provider={provider} />)}
            </div>
          </div>
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-slate-900 to-slate-700 p-5 text-white">
              <p className="text-sm text-slate-200">Upcoming appointment</p>
              <h3 className="mt-2 text-xl font-bold">Soft Glam Makeup</h3>
              <p className="mt-1 text-sm text-slate-200">Glow by Mena • Friday, 10:30 AM</p>
              <button className="mt-4 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-900">Manage booking</button>
            </div>
            <div className="rounded-[1.5rem] border border-slate-100 p-5">
              <p className="text-sm text-slate-500">Saved providers</p>
              <div className="mt-4 space-y-3">
                {providers.slice(0, 3).map((p) => (
                  <div key={p.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900">{p.name}</p>
                      <p className="text-sm text-slate-500">{p.location}</p>
                    </div>
                    <Heart size={18} className="text-rose-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScreenWrapper>
    </div>
  );
}

function BookingFlow() {
  const selected = providers[1];
  return (
    <ScreenWrapper title="Booking flow" subtitle="A checkout-style appointment booking screen.">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-[1.5rem] border border-slate-100 p-5">
            <p className="text-sm text-slate-500">Selected provider</p>
            <div className="mt-3 flex items-center gap-4">
              <img src={selected.image} alt={selected.name} className="h-16 w-16 rounded-2xl object-cover" />
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{selected.name}</h3>
                <p className="text-sm text-slate-500">{selected.specialty}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-slate-100 p-5">
            <p className="font-semibold text-slate-900">Choose service</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {['Soft Glam Makeup', 'Bridal Makeup', 'Photoshoot Makeup', 'Home Service Makeup'].map((item, i) => (
                <button key={item} className={cn('rounded-2xl border p-4 text-left', i === 0 ? 'border-rose-500 bg-rose-50' : 'border-slate-200')}>
                  <p className="font-medium text-slate-900">{item}</p>
                  <p className="mt-1 text-sm text-slate-500">{['GHS 220', 'GHS 450', 'GHS 300', 'GHS 260'][i]}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-slate-100 p-5">
            <p className="font-semibold text-slate-900">Pick date and time</p>
            <div className="mt-4 grid gap-3 md:grid-cols-4">
              {['Thu 21', 'Fri 22', 'Sat 23', 'Sun 24'].map((day, i) => (
                <button key={day} className={cn('rounded-2xl border p-4 text-center', i === 1 ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200')}>
                  {day}
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-4">
              {['9:00 AM', '10:30 AM', '12:00 PM', '2:00 PM'].map((time, i) => (
                <button key={time} className={cn('rounded-2xl border p-3 text-sm font-medium', i === 1 ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-slate-200 text-slate-700')}>
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[1.75rem] bg-slate-900 p-6 text-white">
            <h3 className="text-xl font-bold">Booking summary</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-200">
              <div className="flex justify-between"><span>Service</span><span>Soft Glam Makeup</span></div>
              <div className="flex justify-between"><span>Date</span><span>Fri 22</span></div>
              <div className="flex justify-between"><span>Time</span><span>10:30 AM</span></div>
              <div className="flex justify-between"><span>Location</span><span>Osu, Accra</span></div>
              <div className="flex justify-between"><span>Deposit</span><span>GHS 70</span></div>
            </div>
            <div className="my-5 h-px bg-white/10" />
            <div className="flex justify-between text-lg font-bold"><span>Total</span><span>GHS 220</span></div>
            <button className="mt-5 w-full rounded-2xl bg-rose-500 py-3 font-semibold">Proceed to payment</button>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

function MessagesScreen() {
  return (
    <ScreenWrapper title="Messages" subtitle="In-app conversation preview between clients and providers.">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-4">
          {messages.map((message, idx) => (
            <div key={message.id} className={cn('rounded-[1.5rem] border p-4', idx === 0 ? 'border-rose-500 bg-rose-50' : 'border-slate-100')}>
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-slate-900">{message.name}</p>
                <span className="text-xs text-slate-500">{message.time}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{message.text}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col rounded-[1.5rem] border border-slate-100 lg:col-span-8">
          <div className="border-b border-slate-100 p-4">
            <p className="font-semibold text-slate-900">Ama Beauty Studio</p>
            <p className="text-sm text-slate-500">Active now</p>
          </div>
          <div className="space-y-4 p-4">
            <div className="max-w-md rounded-2xl bg-slate-100 p-3 text-sm text-slate-700">Hi, please come with washed hair for the style.</div>
            <div className="ml-auto max-w-md rounded-2xl bg-rose-500 p-3 text-sm text-white">Perfect, thank you. Do I need to pay the full amount now?</div>
            <div className="max-w-md rounded-2xl bg-slate-100 p-3 text-sm text-slate-700">Just the deposit is fine. The balance can be paid after the appointment.</div>
          </div>
          <div className="mt-auto border-t border-slate-100 p-4">
            <div className="flex gap-3">
              <input className="flex-1 rounded-2xl border border-slate-200 px-4 py-3" placeholder="Type a message..." />
              <button className="rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">Send</button>
            </div>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

function WalletScreen() {
  return (
    <ScreenWrapper title="Wallet & payments" subtitle="Client payment history and saved payment methods.">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-[1.75rem] bg-gradient-to-br from-slate-900 to-rose-600 p-6 text-white">
            <p className="text-sm text-rose-100">Available balance</p>
            <h3 className="mt-2 text-3xl font-bold">GHS 150.00</h3>
            <p className="mt-1 text-sm text-rose-100">Refunds and wallet credits</p>
            <button className="mt-5 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-900">Withdraw</button>
          </div>
        </div>
        <div className="space-y-4 lg:col-span-8">
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard label="Completed payments" value="18" />
            <StatCard label="Pending deposits" value="2" />
            <StatCard label="Saved cards" value="1" />
          </div>
          <div className="rounded-[1.5rem] border border-slate-100 p-5">
            <p className="font-semibold text-slate-900">Recent transactions</p>
            <div className="mt-4 space-y-3">
              {[
                ['Soft Glam Makeup', 'GHS 220', 'Paid'],
                ['Knotless Braids deposit', 'GHS 70', 'Pending'],
                ['Refund - manicure', 'GHS 40', 'Credited'],
              ].map(([item, amount, status]) => (
                <div key={item} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <div>
                    <p className="font-medium text-slate-900">{item}</p>
                    <p className="text-sm text-slate-500">Mobile money / Card</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">{amount}</p>
                    <p className="text-sm text-slate-500">{status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

function ProviderDashboard() {
  return (
    <div className="space-y-6">
      <ScreenWrapper title="Provider dashboard" subtitle="Business insights, bookings, clients, and revenue overview.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {providerStats.map((item) => <StatCard key={item.label} label={item.label} value={item.value} />)}
        </div>
      </ScreenWrapper>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <ScreenWrapper title="Today’s appointments" subtitle="Track bookings and service preparation.">
            <div className="space-y-3">
              {[
                ['9:00 AM', 'Natural glam makeup', 'Abena K.', 'Confirmed'],
                ['12:30 PM', 'Bridal trial session', 'Esi A.', 'Pending'],
                ['3:00 PM', 'Home service touch-up', 'Naa A.', 'Confirmed'],
              ].map(([time, service, client, status]) => (
                <div key={time + service} className="flex flex-col gap-3 rounded-[1.5rem] border border-slate-100 p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{service}</p>
                    <p className="text-sm text-slate-500">{client} • {time}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600')}>{status}</span>
                    <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Open</button>
                  </div>
                </div>
              ))}
            </div>
          </ScreenWrapper>
        </div>
        <div className="space-y-6 lg:col-span-5">
          <ScreenWrapper title="Revenue snapshot" subtitle="Monthly performance preview.">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-emerald-50 to-rose-50 p-5">
              <p className="text-sm text-slate-500">This month</p>
              <h3 className="mt-2 text-3xl font-bold text-slate-900">GHS 4,850</h3>
              <p className="mt-2 text-sm text-emerald-600">+18% from last month</p>
            </div>
          </ScreenWrapper>
          <ScreenWrapper title="Service menu" subtitle="Update pricing and packages.">
            <div className="space-y-3">
              {[
                ['Soft Glam Makeup', 'GHS 220'],
                ['Bridal Makeup', 'GHS 450'],
                ['Home Service Makeup', 'GHS 260'],
              ].map(([service, price]) => (
                <div key={service} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <p className="font-medium text-slate-900">{service}</p>
                  <p className="text-sm font-semibold text-slate-700">{price}</p>
                </div>
              ))}
            </div>
          </ScreenWrapper>
        </div>
      </div>
    </div>
  );
}

function ProviderCalendar() {
  return (
    <ScreenWrapper title="Provider calendar" subtitle="Availability management and appointment scheduling.">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="grid grid-cols-7 gap-3 text-center text-sm">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <div key={day} className="rounded-2xl bg-slate-50 p-3 font-semibold text-slate-700">{day}</div>
            ))}
            {Array.from({ length: 28 }).map((_, i) => (
              <div key={i} className={cn('rounded-2xl border p-4', [7, 10, 14, 18].includes(i) ? 'border-rose-500 bg-rose-50' : 'border-slate-100')}>
                <p className="font-semibold text-slate-900">{i + 1}</p>
                <p className="mt-2 text-xs text-slate-500">{[7, 10, 14, 18].includes(i) ? '2 bookings' : 'Available'}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-[1.5rem] border border-slate-100 p-5">
            <p className="font-semibold text-slate-900">Selected day</p>
            <div className="mt-4 space-y-3">
              {['10:00 AM - Bridal consult', '1:00 PM - Soft glam', '4:30 PM - Touch-up session'].map((slot) => (
                <div key={slot} className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">{slot}</div>
              ))}
            </div>
          </div>
          <button className="w-full rounded-2xl bg-slate-900 py-3 font-semibold text-white">Block time</button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

function ClientProfile() {
  return (
    <ScreenWrapper title="Profile & settings" subtitle="Personal info, preferences, and account management.">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-[1.5rem] border border-slate-100 p-5 text-center">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" alt="Profile" className="mx-auto h-24 w-24 rounded-full object-cover" />
            <h3 className="mt-4 text-xl font-bold text-slate-900">Ama Serwaa</h3>
            <p className="text-sm text-slate-500">Accra, Ghana</p>
          </div>
        </div>
        <div className="space-y-4 lg:col-span-8">
          {['Personal information', 'Beauty preferences', 'Addresses', 'Payment methods', 'Notifications'].map((item) => (
            <div key={item} className="flex items-center justify-between rounded-[1.5rem] border border-slate-100 p-5">
              <p className="font-medium text-slate-900">{item}</p>
              <ChevronRight size={18} className="text-slate-400" />
            </div>
          ))}
        </div>
      </div>
    </ScreenWrapper>
  );
}

function AdminPanel() {
  return (
    <div className="space-y-6">
      <ScreenWrapper title="Admin panel" subtitle="High-level platform oversight, provider approvals, and operational monitoring.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {adminStats.map((item) => <StatCard key={item.label} label={item.label} value={item.value} />)}
        </div>
      </ScreenWrapper>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <ScreenWrapper title="Provider approvals" subtitle="Review and verify new beauty professionals.">
            <div className="space-y-3">
              {['Lash Studio GH', 'Royal Braids Hub', 'Prestige Barbers', 'Nude Nails Studio'].map((name, i) => (
                <div key={name} className="flex flex-col gap-3 rounded-[1.5rem] border border-slate-100 p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{name}</p>
                    <p className="text-sm text-slate-500">{i % 2 === 0 ? 'ID submitted • Portfolio uploaded' : 'Awaiting final review'}</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white">Approve</button>
                    <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Review</button>
                  </div>
                </div>
              ))}
            </div>
          </ScreenWrapper>
        </div>
        <div className="space-y-6 lg:col-span-5">
          <ScreenWrapper title="Disputes & alerts" subtitle="Recent issues needing admin attention.">
            <div className="space-y-3">
              {[
                'Late arrival complaint - Osu booking',
                'Refund request - cancelled home service',
                'Flagged review on Ama Beauty Studio',
              ].map((issue) => (
                <div key={issue} className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">{issue}</div>
              ))}
            </div>
          </ScreenWrapper>
        </div>
      </div>
    </div>
  );
}

export default function BeautyPlatformFrontend() {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const screens = useMemo(() => [
    { key: 'landing', label: 'Landing', icon: Home },
    { key: 'client-home', label: 'Client Home', icon: Search },
    { key: 'booking-flow', label: 'Booking Flow', icon: Calendar },
    { key: 'messages', label: 'Messages', icon: MessageCircle },
    { key: 'wallet', label: 'Wallet', icon: Wallet },
    { key: 'provider-dashboard', label: 'Provider', icon: Briefcase },
    { key: 'provider-calendar', label: 'Calendar', icon: Clock },
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'admin', label: 'Admin', icon: Settings },
  ], []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'client-home':
        return <ClientHome />;
      case 'booking-flow':
        return <BookingFlow />;
      case 'messages':
        return <MessagesScreen />;
      case 'wallet':
        return <WalletScreen />;
      case 'provider-dashboard':
        return <ProviderDashboard />;
      case 'provider-calendar':
        return <ProviderCalendar />;
      case 'profile':
        return <ClientProfile />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <LandingPage setCurrentScreen={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-pink-50 text-slate-900">
      <div className="mx-auto max-w-7xl p-4 md:p-8">
        <header className="mb-6 rounded-[2rem] bg-white/80 p-4 shadow-sm backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold md:text-3xl">GlowLink</h1>
              <p className="text-sm text-slate-500">Full beauty platform interface prototype</p>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-medium">Sign in</button>
              <button className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white">Get started</button>
            </div>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="rounded-2xl border border-slate-200 p-2 md:hidden">
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <nav className="mt-4 hidden flex-wrap gap-2 md:flex">
            {screens.map((screen) => {
              const Icon = screen.icon;
              return (
                <button
                  key={screen.key}
                  onClick={() => setCurrentScreen(screen.key)}
                  className={cn(
                    'flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition',
                    currentScreen === screen.key ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-600'
                  )}
                >
                  <Icon size={16} />
                  {screen.label}
                </button>
              );
            })}
          </nav>

          {mobileMenuOpen ? (
            <nav className="mt-4 grid gap-2 md:hidden">
              {screens.map((screen) => {
                const Icon = screen.icon;
                return (
                  <button
                    key={screen.key}
                    onClick={() => {
                      setCurrentScreen(screen.key);
                      setMobileMenuOpen(false);
                    }}
                    className={cn(
                      'flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition',
                      currentScreen === screen.key ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-600'
                    )}
                  >
                    <Icon size={16} />
                    {screen.label}
                  </button>
                );
              })}
            </nav>
          ) : null}
        </header>

        {renderScreen()}

        <footer className="mt-8 rounded-[2rem] bg-gradient-to-r from-slate-900 to-rose-600 p-8 text-white shadow-sm">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm text-rose-100">Prototype status</p>
              <h3 className="mt-2 text-3xl font-bold">Your full app interface is now structured into major user journeys.</h3>
              <p className="mt-3 max-w-xl text-sm text-rose-50/90">This gives you a strong frontend starting point for investor demos, development handoff, and UI expansion into a real production app.</p>
            </div>
            <div className="grid gap-3 md:justify-self-end">
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm">Client experience screens included</div>
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm">Provider dashboard screens included</div>
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm">Admin operations preview included</div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
