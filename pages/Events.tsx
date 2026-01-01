
import React from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { Calendar, ArrowRight, MapPin, Clock } from 'lucide-react';

interface EventCardProps {
  event: any;
  index: number;
  isPast?: boolean;
  isOngoing?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ event, index, isPast = false, isOngoing = false }) => (
  <Link 
    to={`/events/${index}`}
    className={`bg-white/5 backdrop-blur-3xl border border-white/20 rounded-3xl p-6 transition-all group hover:-translate-y-2 block 
      ${isPast ? 'opacity-60 hover:opacity-100' : 'hover:bg-white/10 hover:shadow-2xl'}
      ${isOngoing ? 'ring-2 ring-green-400' : ''}
    `}
  >
       <div className="h-48 mb-6 rounded-2xl overflow-hidden relative bg-black/20">
          {event.image ? (
            <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center border border-white/5">
                <Calendar size={40} className="text-white/20" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className={`absolute bottom-3 left-3 text-white text-[10px] font-black uppercase px-3 py-1 rounded-lg shadow-sm tracking-widest
             ${isPast ? 'bg-white/20' : isOngoing ? 'bg-green-600' : 'bg-[#E4007C]'}`}>
            {isOngoing ? 'Happening Now' : event.date}
          </div>
       </div>
       
       <h3 className="text-xl font-black text-white mb-2 leading-tight tracking-tight">{event.title}</h3>
       
       <div className="flex items-center gap-4 text-white/40 text-[10px] font-black uppercase tracking-widest mb-4">
          {event.time && <span className="flex items-center gap-1"><Clock size={12} /> {event.time}</span>}
          {event.location && <span className="flex items-center gap-1"><MapPin size={12} /> {event.location}</span>}
       </div>

       <p className="text-white/60 text-sm mb-6 line-clamp-3 leading-relaxed font-medium">
         {event.shortDescription || (event.description ? (event.description.length > 100 ? event.description.substring(0, 100) + '...' : event.description) : "Click for details.")}
       </p>
       
       <span className={`inline-flex items-center gap-2 font-black text-xs uppercase tracking-widest group-hover:text-white transition-colors ${isPast ? 'text-white/20' : 'text-pink-400'}`}>
           {isPast ? 'View Record' : 'Read More'} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
       </span>
  </Link>
);

const Events: React.FC = () => {
  const { content } = useContent();
  const events = content.events || [];

  const eventsWithIndex = events.map((e: any, i: number) => ({ ...e, originalIndex: i }));

  const featuredEvents = eventsWithIndex.filter((e: any) => e.isFeatured === true);
  const ongoingEvents = eventsWithIndex.filter((e: any) => e.status === 'Ongoing' && e.isFeatured !== true);
  const upcomingEvents = eventsWithIndex.filter((e: any) => (e.status === 'Upcoming' || !e.status) && e.isFeatured !== true);
  const pastEvents = eventsWithIndex.filter((e: any) => e.status === 'Past' && e.isFeatured !== true);

  return (
    <div className="min-h-[80vh] space-y-20 pb-32">
      
      <div className="max-w-7xl mx-auto px-4 pt-16 text-center animate-fade-in">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full mb-8 shadow-2xl">
           <Calendar size={18} className="text-[#E4007C]" />
           <span className="text-xs font-black tracking-[0.2em] uppercase text-white drop-shadow-md">Campus Activities</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 drop-shadow-2xl tracking-tighter uppercase">Events & Competitions</h1>
        <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed font-bold">
          Participate in workshops, competitions, and sessions designed to spark your creativity.
        </p>
      </div>

      {featuredEvents.length > 0 && (
        <section className="space-y-12 animate-fade-in w-full px-4 lg:px-8 max-w-7xl mx-auto">
           <div className="flex items-center gap-4">
              <h2 className="text-xs font-black text-white uppercase tracking-[0.4em] opacity-40">Featured Event</h2>
              <div className="h-px flex-1 bg-white/10"></div>
           </div>
           
           {featuredEvents.map((event: any) => (
              <Link to={`/events/${event.originalIndex}`} key={event.originalIndex} className="bg-white/10 backdrop-blur-3xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row group w-full hover:bg-white/15 transition-all border border-white/20 h-auto min-h-[500px]">
                <div className="lg:w-7/12 relative overflow-hidden h-64 lg:h-auto bg-black/40">
                    {event.bannerImage || event.image ? (
                      <img src={event.bannerImage || event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Calendar size={64} className="text-white/10" />
                      </div>
                    )}
                </div>
                <div className="lg:w-5/12 p-8 lg:p-16 flex flex-col justify-center relative">
                    <div className="flex items-center gap-6 text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-6 border-b border-white/10 pb-6">
                      <span className="flex items-center gap-2 text-[#E4007C]"><Calendar size={16} /> {event.date}</span>
                      {event.time && <span className="flex items-center gap-2"><Clock size={16} /> {event.time}</span>}
                    </div>
                    <h3 className="text-3xl lg:text-5xl font-black text-white mb-8 tracking-tighter leading-tight group-hover:text-pink-300 transition-colors">{event.title}</h3>
                    <p className="text-white/70 mb-10 leading-relaxed font-bold text-lg">
                      {event.shortDescription || (event.description ? (event.description.length > 150 ? event.description.substring(0, 150) + '...' : event.description) : "")}
                    </p>
                    <span className="self-start px-10 py-5 rounded-2xl bg-white text-[#E4007C] font-black text-sm group-hover:scale-110 transition-all shadow-2xl flex items-center gap-3">
                      View Details <ArrowRight size={18} />
                    </span>
                </div>
              </Link>
           ))}
        </section>
      )}

      {ongoingEvents.length > 0 && (
        <section className="space-y-12 animate-fade-in max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">Ongoing Now</h2>
             </div>
             <div className="h-px flex-1 bg-white/10"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {ongoingEvents.map((event: any) => (
              <EventCard key={event.originalIndex} event={event} index={event.originalIndex} isOngoing={true} />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-12 animate-fade-in max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-6">
           <h2 className="text-3xl font-black text-white uppercase tracking-tight">Upcoming</h2>
           <div className="h-px flex-1 bg-white/10"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {upcomingEvents.map((event: any) => (
            <EventCard key={event.originalIndex} event={event} index={event.originalIndex} />
          ))}
        </div>
      </section>

    </div>
  );
};

export default Events;
