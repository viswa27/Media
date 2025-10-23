import { useEffect, useState } from 'react';
import { supabase } from '../contexts/SupabaseContext';
import { RealtimePostgresChangesPayload } from '@supabase/supabase-js';

export interface RealtimeData {
  users: any[];
  streams: any[];
  videos: any[];
  titles: any[];
  userLibrary: any[];
}

export const useRealtimeData = () => {
  const [data, setData] = useState<RealtimeData>({
    users: [],
    streams: [],
    videos: [],
    titles: [],
    userLibrary: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial data fetch
    const fetchInitialData = async () => {
      try {
        const [usersRes, streamsRes, videosRes, titlesRes, userLibraryRes] = await Promise.all([
          supabase.from('user_profiles').select('*'),
          supabase.from('streams').select('*'),
          supabase.from('videos').select('*'),
          supabase.from('titles').select('*'),
          supabase.from('user_library').select('*')
        ]);

        setData({
          users: usersRes.data || [],
          streams: streamsRes.data || [],
          videos: videosRes.data || [],
          titles: titlesRes.data || [],
          userLibrary: userLibraryRes.data || []
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching initial data:', error);
        setLoading(false);
      }
    };

    fetchInitialData();

    // Set up real-time subscriptions
    const subscriptions = [
      // Users real-time subscription
      supabase
        .channel('user_profiles_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'user_profiles'
          },
          (payload: RealtimePostgresChangesPayload<any>) => {
            console.log('User profile changed:', payload);
            setData(prev => ({
              ...prev,
              users: handleRealtimeChange(prev.users, payload)
            }));
          }
        )
        .subscribe(),

      // Streams real-time subscription
      supabase
        .channel('streams_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'streams'
          },
          (payload: RealtimePostgresChangesPayload<any>) => {
            console.log('Stream changed:', payload);
            setData(prev => ({
              ...prev,
              streams: handleRealtimeChange(prev.streams, payload)
            }));
          }
        )
        .subscribe(),

      // Videos real-time subscription
      supabase
        .channel('videos_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'videos'
          },
          (payload: RealtimePostgresChangesPayload<any>) => {
            console.log('Video changed:', payload);
            setData(prev => ({
              ...prev,
              videos: handleRealtimeChange(prev.videos, payload)
            }));
          }
        )
        .subscribe(),

      // Titles real-time subscription
      supabase
        .channel('titles_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'titles'
          },
          (payload: RealtimePostgresChangesPayload<any>) => {
            console.log('Title changed:', payload);
            setData(prev => ({
              ...prev,
              titles: handleRealtimeChange(prev.titles, payload)
            }));
          }
        )
        .subscribe(),

      // User Library real-time subscription
      supabase
        .channel('user_library_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'user_library'
          },
          (payload: RealtimePostgresChangesPayload<any>) => {
            console.log('User library changed:', payload);
            setData(prev => ({
              ...prev,
              userLibrary: handleRealtimeChange(prev.userLibrary, payload)
            }));
          }
        )
        .subscribe()
    ];

    // Cleanup subscriptions
    return () => {
      subscriptions.forEach(subscription => {
        supabase.removeChannel(subscription);
      });
    };
  }, []);

  const handleRealtimeChange = (currentData: any[], payload: RealtimePostgresChangesPayload<any>) => {
    const { eventType, new: newRecord, old: oldRecord } = payload;

    switch (eventType) {
      case 'INSERT':
        return [...currentData, newRecord];
      
      case 'UPDATE':
        return currentData.map(item => 
          item.id === newRecord.id ? newRecord : item
        );
      
      case 'DELETE':
        return currentData.filter(item => item.id !== oldRecord.id);
      
      default:
        return currentData;
    }
  };

  return { data, loading, refetch: () => window.location.reload() };
};