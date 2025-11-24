import React, { useState } from 'react';
import { X, MapPin, DollarSign, Calendar, Thermometer, Coins, MessageCircle, Heart, Star, Camera, Utensils, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function DestinationDetail({ destination, onClose, onSave }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Hero Section */}
          <div className="relative h-96">
            <img
              src={destination.hero_image || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600'}
              alt={destination.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
            >
              <X className="w-6 h-6 text-slate-800" />
            </button>
            
            {/* Save Button */}
            <button
              onClick={() => onSave(destination)}
              className="absolute top-6 right-24 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
            >
              <Heart className="w-6 h-6 text-[#FB8500]" />
            </button>
            
            {/* Title */}
            <div className="absolute bottom-8 left-8 right-8">
              <Badge className="mb-4 bg-white/90 backdrop-blur-sm text-[#0A2463] border-0 px-4 py-2 font-semibold">
                <MapPin className="w-4 h-4 mr-2" />
                {destination.country}
              </Badge>
              <h1 className="text-5xl font-bold text-white mb-3">{destination.name}</h1>
              {destination.description && (
                <p className="text-xl text-slate-200 max-w-3xl">{destination.description}</p>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 bg-slate-50">
            {destination.budget_min && (
              <div className="text-center">
                <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <DollarSign className="w-7 h-7 text-white" />
                </div>
                <p className="text-sm text-slate-600 font-medium">Daily Budget</p>
                <p className="text-xl font-bold text-slate-800">
                  ${destination.budget_min}-${destination.budget_max}
                </p>
              </div>
            )}
            
            {destination.best_time && (
              <div className="text-center">
                <div className="w-14 h-14 bg-[#FFB703] rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-7 h-7 text-white" />
                </div>
                <p className="text-sm text-slate-600 font-medium">Best Time</p>
                <p className="text-xl font-bold text-slate-800">{destination.best_time}</p>
              </div>
            )}
            
            {destination.average_temp && (
              <div className="text-center">
                <div className="w-14 h-14 bg-[#06A77D] rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Thermometer className="w-7 h-7 text-white" />
                </div>
                <p className="text-sm text-slate-600 font-medium">Avg. Temperature</p>
                <p className="text-xl font-bold text-slate-800">{destination.average_temp}</p>
              </div>
            )}
            
            {destination.currency && (
              <div className="text-center">
                <div className="w-14 h-14 bg-[#FB8500] rounded-2xl flex items-center justify-center mx-auto mb-3">
 