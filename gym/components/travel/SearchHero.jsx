import React, { useState } from 'react';
import { Search, Sparkles, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function SearchHero({ onSearch, isSearching }) {
  const [query, setQuery] = useState('');

  const popularDestinations = [
    'Paris', 'Tokyo', 'Bali', 'New York', 'Dubai', 'Santorini', 'Maldives', 'Iceland'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/5 rounded-full animate-float" />
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-white/5 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-8 h-8 text-[#FFB703] animate-pulse" />
            <span className="text-[#FFB703] font-semibold text-lg">Discover Your Next Adventure</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Explore the World
            <br />
            <span className="text-[#06A77D]">Your Way</span>
          </h1>
          
          <p className="text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Get real-time information, budget estimates, and personalized recommendations for any destination worldwide
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FFB703] to-[#06A77D] rounded-3xl opacity-30 group-hover:opacity-50 blur transition-opacity" />
            <div className="relative bg-white rounded-3xl shadow-2xl p-3 flex gap-3">
              <div className="flex-1 flex items-center gap-3 px-4">
                <Search className="w-6 h-6 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Where do you want to go? (e.g., Tokyo, Paris, Bali...)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="border-0 text-lg focus-visible:ring-0 focus-visible:ring-offset-0"
                  disabled={isSearching}
                />
              </div>
              <Button
                type="submit"
                className="gradient-sunset text-white px-8 py-6 rounded-2xl hover:opacity-90 transition-opacity text-lg font-semibold disabled:opacity-50"
                disabled={isSearching || !query.trim()}
              >
                {isSearching ? 'Searching...' : 'Search'}
              </Button>
            </div>
          </div>
        </form>

        {/* Popular Destinations */}
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-slate-300" />
            <span className="text-slate-300 font-medium">Trending Destinations</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {popularDestinations.map((dest) => (
              <button
                key={dest}
                onClick={() => {
                  setQuery(dest);
                  onSearch(dest);
                }}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full font-medium transition-all hover:scale-105 border border-white/20"
                disabled={isSearching}
              >
                {dest}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}