import React from "react";
import { HiOutlineMailOpen } from "react-icons/hi";


const JoinCommunity = () => {
  return (
    <div>
      <section className="mt-5 mb-20 border border-border rounded-3xl backdrop-blur-2xl">
        <div className="max-w-4xl mx-auto px-4">
          <div className="glass-card p-12 text-center relative overflow-hidden">
            <div className="absolute -top-5 right-20 p-8 opacity-10">
              <span className="material-symbols-outlined text-9xl">
                <HiOutlineMailOpen />
              </span>
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-4">
                Join the Community
              </h2>
              <p className="text-slate-300 mb-8 max-w-lg mx-auto">
                Get notified about new arrivals, upcoming adoption events, and
                heartwarming success stories directly in your inbox.
              </p>
              <form classNameName="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  className="flex-grow px-6 py-4 bg-background-dark/50 border border-border rounded-xl focus:ring-2 focus:ring-accent focus:outline-none text-white text-sm"
                  placeholder="Enter your email address"
                  type="email"
                />
                <button className="ml-3 bg-accent hover:bg-accent-2 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-accent/20 whitespace-nowrap">
                  Subscribe
                </button>
              </form>
              <p className="text-[10px] text-slate-500 mt-6 italic uppercase tracking-widest ">
                No spam, only pawsitive vibes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JoinCommunity;
