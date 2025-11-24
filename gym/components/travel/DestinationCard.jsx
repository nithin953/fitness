import React from 'react';
import { MapPin, DollarSign, Calendar, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function DestinationCard({ destination, onSelect, onSave }) {
  return (
    <Card className="overflow-hidden hover-lift cursor-pointer group border-0 shadow-lg">
      <div className="relative h-64 overflow-hidden" onClick={() => onSelect(destination)}>
        <img
          src={destination.hero_image || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800'}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Save Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSave(destination);
          }}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
        >
          <Heart className="w-5 h-5 text-[#FB8500]" />
        </button>
        
        {/* Location Badge */}
        <div className="absolute top-4 left-4">
          <Badge className="bg-white/90 backdrop-blur-sm text-[#0A2463] border-0 px-3 py-1.5 font-semibold">
            <MapPin className="w-3.5 h-3.5 mr-1.5" />
            {destination.country}
          </Badge>
        </div>
        
        {/* Destination Name */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-bold text-white mb-1">{destination.name}</h3>
          {destination.description && (
            <p className="text-slate-200 text-sm line-clamp-2">{destination.description}</p>
          )}
        </div>
      </div>
      
      <div className="p-6" onClick={() => onSelect(destination)}>
        <div className="flex items-center justify-between mb-4">
          {destination.budget_min && destination.budget_max && (
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#06A77D]/10 rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-[#06A77D]" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Daily Budget</p>
                <p className="text-sm font-bold text-slate-800">
                  ${destination.budget_min} - ${destination.budget_max}
                </p>
              </div>
            </div>
          )}
          
          {destination.best_time && (
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#FB8500]" />
              <div>
                <p className="text-xs text-slate-500">Best Time</p>
                <p className="text-sm font-semibold text-slate-800">{destination.best_time}</p>
              </div>
            </div>
          )}
        </div>
        
        {destination.activities && destination.activities.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {destination.activities.slice(0, 3).map((activity, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs bg-slate-100">
                {activity}
              </Badge>
            ))}
            {destination.activities.length > 3 && (
              <Badge variant="secondary" className="text-xs bg-slate-100">
                +{destination.activities.length - 3} more
              </Badge>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}