import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import SearchHero from '../components/travel/SearchHero';
import DestinationCard from '../components/travel/DestinationCard';
import DestinationDetail from '../components/travel/DestinationDetail';
import { Loader2, Globe, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const queryClient = useQueryClient();

  // Fetch existing destinations
  const { data: destinations = [] } = useQuery({
    queryKey: ['destinations'],
    queryFn: () => base44.entities.Destination.list('-created_date', 50),
  });

  // Create destination mutation
  const createDestination = useMutation({
    mutationFn: (data) => base44.entities.Destination.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['destinations'] });
    },
  });

  // Save destination mutation
  const saveDestination = useMutation({
    mutationFn: (destId) => base44.entities.SavedDestination.create({ destination_id: destId }),
    onSuccess: () => {
      toast.success('Destination saved to your collection!');
      queryClient.invalidateQueries({ queryKey: ['saved-destinations'] });
    },
  });

  const handleSearch = async (query) => {
    setIsSearching(true);
    setSearchQuery(query);
    
    try {
      // Use LLM with internet context to get real destination data
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a travel expert. Provide comprehensive information about "${query}" as a travel destination.
        
Include:
- Exact destination name and country
- Detailed description (2-3 sentences)
- Daily budget range in local currency (minimum and maximum for budget travelers to luxury)
- Best time to visit (specific months or season)
- Average temperature range
- Local currency code and symbol (e.g., EUR €, JPY ¥, INR ₹)
- Primary language(s) spoken
- Top 5-7 hotels/accommodations with price ranges in local currency
- Top 5 restaurants/dining places with price ranges
- Top 5 must-visit attractions with descriptions and entry prices in local currency
- 8-10 popular activities
- 5-6 must-try local dishes
- 5-7 essential travel tips
- Transportation options and average costs

Be specific, accurate, and use current information. Use the actual local currency for all prices.`,
        add_context_from_internet: true,
        response_json_schema: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            country: { type: 'string' },
            description: { type: 'string' },
            budget_min: { type: 'number' },
            budget_max: { type: 'number' },
            best_time: { type: 'string' },
            average_temp: { type: 'string' },
            currency: { type: 'string' },
            language: { type: 'string' },
            hotels: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  description: { type: 'string' },
                  price_range: { type: 'string' },
                  rating: { type: 'string' }
                }
              }
            },
            restaurants: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  cuisine_type: { type: 'string' },
                  price_range: { type: 'string' }
                }
              }
            },
            top_attractions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  description: { type: 'string' },
                  price: { type: 'string' }
                }
              }
            },
            activities: {
              type: 'array',
              items: { type: 'string' }
            },
            cuisine: {
              type: 'array',
              items: { type: 'string' }
            },
            travel_tips: {
              type: 'array',
              items: { type: 'string' }
            },
            transportation: {
              type: 'array',
              items: { type: 'string' }
            }
          }
        }
      });

      // Get a beautiful hero image for the destination
      const imageUrl = `https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80`;
      
      const destinationData = {
        ...result,
        hero_image: imageUrl,
        saved_count: 0
      };

      // Save to database
      const created = await createDestination.mutateAsync(destinationData);
      
      setSearchResults([created]);
      setSelectedDestination(created);
      
      toast.success(`Found amazing information about ${result.name}!`);
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Could not find destination information. Please try another location.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSaveDestination = async (destination) => {
    try {
      const user = await base44.auth.me();
      if (!user) {
        base44.auth.redirectToLogin();
        return;
      }
      await saveDestination.mutateAsync(destination.id);
    } catch (error) {
      if (error.message?.includes('not authenticated')) {
        base44.auth.redirectToLogin();
      } else {
        toast.error('Could not save destination');
      }
    }
  };

  // Featured destinations to show initially
  const featuredDestinations = destinations.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Search Section */}
      <SearchHero onSearch={handleSearch} isSearching={isSearching} />

      {/* Loading State */}
      {isSearching && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-4 bg-white rounded-2xl shadow-lg px-8 py-6">
              <Loader2 className="w-8 h-8 text-[#0A2463] animate-spin" />
              <div className="text-left">
                <p className="text-lg font-semibold text-slate-800">Searching the world...</p>
                <p className="text-sm text-slate-500">Gathering real-time destination information</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Results */}
      {!isSearching && searchResults.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-8 h-8 text-[#06A77D]" />
              <h2 className="text-4xl font-bold text-slate-800">Search Results</h2>
            </div>
            <p className="text-lg text-slate-600">
              Found {searchResults.length} amazing destination{searchResults.length !== 1 ? 's' : ''} for "{searchQuery}"
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {searchResults.map((dest) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                onSelect={setSelectedDestination}
                onSave={handleSaveDestination}
              />
            ))}
          </div>
        </div>
      )}

      {/* Featured Destinations */}
      {!isSearching && searchResults.length === 0 && featuredDestinations.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-[#FFB703]" />
              <h2 className="text-4xl font-bold text-slate-800">Featured Destinations</h2>
            </div>
            <p className="text-lg text-slate-600">
              Discover these handpicked destinations loved by travelers worldwide
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredDestinations.map((dest) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                onSelect={setSelectedDestination}
                onSave={handleSaveDestination}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!isSearching && searchResults.length === 0 && featuredDestinations.length === 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <Globe className="w-24 h-24 text-slate-300 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Start Your Adventure</h3>
            <p className="text-lg text-slate-600">
              Search for any destination in the world to get started
            </p>
          </div>
        </div>
      )}

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <DestinationDetail
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          onSave={handleSaveDestination}
        />
      )}
    </div>
  );
}