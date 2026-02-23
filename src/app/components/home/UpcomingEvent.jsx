import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Handshake,
  Mail,
  MessageCircleHeart,
  PawPrint,
} from "lucide-react";
import React from "react";

const UpcomingEvent = () => {
  return (
    <div>
<<<<<<< HEAD


=======
>>>>>>> 5181d07cac4bf559ce4987ef64312813eefef7d3
      {/* ============================= */}

      <section className="relative overflow-hidden">
        <div className="py-5">
          <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] overflow-hidden">
            {/* header */}
            <div className="border-b border-border px-4 sm:px-6 py-5">
              <p className="text-xs font-semibold tracking-widest text-primary flex items-center gap-2">
                <Handshake /> COMMUNITY
              </p>

              <div className="mt-2 flex items-start sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="text-[clamp(22px,3vw,34px)] font-bold text-foreground leading-tight">
                    Upcoming <span className="text-accent">Event</span>
                  </h2>
                </div>

                {/* arrows (always available, better UX) */}
              </div>
            </div>

            {/* card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-7 pt-8">
              <div className="border border-border rounded-3xl glass-card p-6 flex gap-6 hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="flex-shrink-0 w-16 h-20 bg-background-dark rounded-xl flex flex-col items-center justify-center border border-border-dark group-hover:border-primary/30 transition-colors">
                  <span className="text-primary font-bold text-xl leading-none">
                    15
                  </span>
                  <span className="text-slate-500 text-[10px] uppercase font-bold mt-1">
                    OCT
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-primary font-bold uppercase tracking-wider">
                    Adoption Drive
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Weekend Meet-the-Pet
                  </h3>
                  <p className="text-slate-400 text-xs mb-3 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">
                      location_on
                    </span>{" "}
                    Main Shelter Plaza
                  </p>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Meet our latest rescues and find your soulmate in person.
                  </p>
                </div>
              </div>
              <div className="border border-border rounded-3xl glass-card p-6 flex gap-6 hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="flex-shrink-0 w-16 h-20 bg-background-dark rounded-xl flex flex-col items-center justify-center border border-border-dark group-hover:border-primary/30 transition-colors">
                  <span className="text-primary font-bold text-xl leading-none">
                    22
                  </span>
                  <span className="text-slate-500 text-[10px] uppercase font-bold mt-1">
                    OCT
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">
                    Workshop
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Volunteer Training 101
                  </h3>
                  <p className="text-slate-400 text-xs mb-3 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">
                      location_on
                    </span>{" "}
                    Community Room B
                  </p>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Learn how to assist our animals and become a certified
                    helper.
                  </p>
                </div>
              </div>
              <div className="border border-border rounded-3xl glass-card p-6 flex gap-6 hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="flex-shrink-0 w-16 h-20 bg-background-dark rounded-xl flex flex-col items-center justify-center border border-border-dark group-hover:border-primary/30 transition-colors">
                  <span className="text-primary font-bold text-xl leading-none">
                    05
                  </span>
                  <span className="text-slate-500 text-[10px] uppercase font-bold mt-1">
                    NOV
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-blue-500 font-bold uppercase tracking-wider">
                    Charity
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Paws &amp; Plates Gala
                  </h3>
                  <p className="text-slate-400 text-xs mb-3 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">
                      location_on
                    </span>{" "}
                    Grand City Hall
                  </p>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    A night of fundraising and stories to support medical needs.
                  </p>
                </div>
              </div>
            </div>

            {/* bottom highlight */}
            <div className="pointer-events-none h-16 sm:h-20 bg-gradient-to-t from-accent/10 to-transparent" />
          </div>
<<<<<<< HEAD

          {/* card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-7 pt-8">
            <div className="border border-border rounded-3xl glass-card p-6 flex gap-6 hover:border-primary/50 cursor-pointer group bg-surface hover:bg-surface-2 transition-all">
              <div className="flex-shrink-0 w-16 h-20 bg-background-dark rounded-xl flex flex-col items-center justify-center border border-border group-hover:border-primary/30 transition-colors">
                <span className="text-primary font-bold text-xl leading-none">
                  15
                </span>
                <span className="text-slate-500 text-[10px] uppercase font-bold mt-1">
                  OCT
                </span>
              </div>
              <div>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider">
                  Adoption Drive
                </span>
                <h3 className="text-lg font-bold text-white mb-2">
                  Weekend Meet-the-Pet
                </h3>
                <p className="text-slate-400 text-xs mb-3 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    location_on
                  </span>{" "}
                  Main Shelter Plaza
                </p>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Meet our latest rescues and find your soulmate in person.
                </p>
              </div>
            </div>
            <div className="border border-border rounded-3xl glass-card p-6 flex gap-6 hover:border-border cursor-pointer group bg-surface hover:bg-surface-2 transition-all">
              <div className="flex-shrink-0 w-16 h-20 bg-background-dark rounded-xl flex flex-col items-center justify-center border border-border group group-hover:border-primary/30 bg-surface hover:bg-surface-2 transition-all ">
                <span className="text-primary font-bold text-xl leading-none">
                  22
                </span>
                <span className="text-slate-500 text-[10px] uppercase font-bold mt-1">
                  OCT
                </span>
              </div>
              <div>
                <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">
                  Workshop
                </span>
                <h3 className="text-lg font-bold text-white mb-2">
                  Volunteer Training 101
                </h3>
                <p className="text-slate-400 text-xs mb-3 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    location_on
                  </span>{" "}
                  Community Room B
                </p>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Learn how to assist our animals and become a certified helper.
                </p>
              </div>
            </div>
            <div className="border border-border rounded-3xl glass-card p-6 flex gap-6 hover:border-primary/50 cursor-pointer group bg-surface hover:bg-surface-2 transition-all">
              <div className="flex-shrink-0 w-16 h-20 rounded-xl flex flex-col items-center justify-center border border-border group-hover:border-primary/30 bg-surface hover:bg-surface-2 transition-all">
                <span className="text-primary font-bold text-xl leading-none">
                  05
                </span>
                <span className="text-slate-500 text-[10px] uppercase font-bold mt-1">
                  NOV
                </span>
              </div>
              <div>
                <span className="text-[10px] text-blue-500 font-bold uppercase tracking-wider">
                  Charity
                </span>
                <h3 className="text-lg font-bold text-white mb-2">
                  Paws &amp; Plates Gala
                </h3>
                <p className="text-slate-400 text-xs mb-3 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    location_on
                  </span>{" "}
                  Grand City Hall
                </p>
                <p className="text-slate-500 text-xs leading-relaxed">
                  A night of fundraising and stories to support medical needs.
                </p>
              </div>
            </div>
          </div>
         
          {/* bottom highlight */}
          <div className="pointer-events-none h-16 sm:h-20 bg-gradient-to-t from-accent/10 to-transparent" />
=======
>>>>>>> 5181d07cac4bf559ce4987ef64312813eefef7d3
        </div>
      </section>
    </div>
  );
};

export default UpcomingEvent;
