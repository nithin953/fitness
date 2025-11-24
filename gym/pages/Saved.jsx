import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import DestinationCard from '../components/travel/DestinationCard';
import DestinationDetail from '../components/travel/DestinationDetail';
import { Heart, Trash2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function Saved() {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [user, setUser] = useState(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {
      base44.auth.redirectToLogin(window.location.pathname);
    });
  }, []);

  // Fetch saved destinations
  const { data: savedDestinations = [], isLoading } = useQuery({
    queryKey: ['saved-destinations'],
    queryFn: async () => {
      const saved = await base44.entities.SavedDestination.list('-created_date', 100);
      
      // Fetch full destination details for each saved item
      const destinations = await Promise.all(
        saved.map(async (item) => {
          try {
            const dest = await base44.entities.Destination.filter({ id: item.destination_id });
            return dest[0] ? { ...dest[0], savedId: item.id, savedNotes: item.notes } : null;
          } catch {
            return null;
          }
        })
      );
      
      return destinations.filter(d => d !== null);
    },
    enabled: !!user,
  });

  // Delete saved destination
  const deleteSaved = useMutation({
    mutationFn: (savedId) => base44.entities.SavedDestination.delete(savedId),
    onSuccess: () => {
      toast.success('Removed from your saved destinations');
      queryClient.invalidateQueries({ queryKey: ['saved-destinations'] });
    },
  });

  const handleRemove = async (destination) => {
    if (window.confirm(`Remove ${destination.name} from your saved destinations?`)) {
      await deleteSaved.mutateAsync(destination.savedId);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#0A2463]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A2463] to-[#3E92CC] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Heart className="w-9 h-9 text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-bold">Saved Destinations</h1>
              <p className="text-xl text-slate-200 mt-2">
                Your personal collection of dream destinations
              </p>
            </div>
          </div>
          
          {savedDestinations.length > 0 && (
            <div className="mt-8 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
              <span className="text-3xl font-bold">{savedDestinations.length}</span>
              <span className="text-slate-200">destination{savedDestinations.length !== 1 ? 's' : ''} saved</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {isLoading ? (
          <div className="text-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-[#0A2463] mx-auto mb-4" />
            <p className="text-slate-600">Loading your saved destinations...</p>
          </div>
        ) : savedDestinations.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-16 h-16 text-slate-300" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">No Saved Destinations Yet</h2>
            <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
              Start exploring destinations and save your favorites to plan your next adventure
            </p>
            <Button
              onClick={() => window.location.href = '/'}
              className="gradient-primary text-white px-8 py-6 text-lg rounded-2xl hover:opacity-90"
            >
              Discover Destinations
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedDestinations.map((dest) => (
              <div key={dest.id} className="relative group">
                <DestinationCard
                  destination={dest}
                  onSelect={setSelectedDestination}
                  onSave={() => {}}
                />
                
                {/* Remove Button */}
                <Button
                  onClick={() => handleRemove(dest)}
                  variant="destructive"
                  size="sm"
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg rounded-full"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <DestinationDetail
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          onSave={() => {}}
        />
      )}
    </div>
  );
}