import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useRealtimeData } from '../hooks/useRealtimeData';

export default function HomeScreen({ navigation }: any) {
  const { userProfile, signOut } = useAuth();
  const { data, loading, refetch } = useRealtimeData();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } catch (error) {
      Alert.alert('Error', 'Failed to refresh data');
    } finally {
      setRefreshing(false);
    }
  };

  // Get live streams count
  const liveStreamsCount = data.streams.filter(stream => stream.status === 'live').length;
  const totalVideos = data.videos.length;
  const userLibraryCount = data.userLibrary.length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Welcome back!</Text>
            <Text style={styles.userName}>
              {userProfile?.full_name || 'User'}
            </Text>
            <Text style={styles.planText}>
              {userProfile?.subscription_plan?.toUpperCase() || 'FREE'} Plan
            </Text>
          </View>
          <TouchableOpacity onPress={signOut} style={styles.signOutButton}>
            <Ionicons name="log-out-outline" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('Live')}
            >
              <Ionicons name="play-circle" size={40} color="#3b82f6" />
              <Text style={styles.actionText}>Watch Live</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('Past Shows')}
            >
              <Ionicons name="film" size={40} color="#3b82f6" />
              <Text style={styles.actionText}>Past Shows</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('My Library')}
            >
              <Ionicons name="library" size={40} color="#3b82f6" />
              <Text style={styles.actionText}>My Library</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('Profile')}
            >
              <Ionicons name="person" size={40} color="#3b82f6" />
              <Text style={styles.actionText}>Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Featured Content */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Content</Text>
          <View style={styles.featuredCard}>
            <View style={styles.featuredImage}>
              <Ionicons name="play-circle" size={60} color="#fff" />
            </View>
            <View style={styles.featuredContent}>
              <Text style={styles.featuredTitle}>
                {liveStreamsCount > 0 ? `${liveStreamsCount} Live Streams` : 'No Live Streams'}
              </Text>
              <Text style={styles.featuredDescription}>
                {liveStreamsCount > 0 
                  ? 'Join our live streaming session' 
                  : 'Check back later for live content'
                }
              </Text>
              <TouchableOpacity 
                style={[styles.featuredButton, { opacity: liveStreamsCount > 0 ? 1 : 0.5 }]}
                disabled={liveStreamsCount === 0}
                onPress={() => navigation.navigate('Live')}
              >
                <Text style={styles.featuredButtonText}>
                  {liveStreamsCount > 0 ? 'Watch Now' : 'Coming Soon'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityList}>
            <View style={styles.activityItem}>
              <Ionicons name="library-outline" size={20} color="#666" />
              <Text style={styles.activityText}>
                {userLibraryCount} items in your library
              </Text>
            </View>
            <View style={styles.activityItem}>
              <Ionicons name="film-outline" size={20} color="#666" />
              <Text style={styles.activityText}>
                {totalVideos} videos available
              </Text>
            </View>
            <View style={styles.activityItem}>
              <Ionicons name="sync-outline" size={20} color="#666" />
              <Text style={styles.activityText}>
                Data synced in real-time with admin dashboard
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 5,
  },
  planText: {
    fontSize: 12,
    color: '#3b82f6',
    fontWeight: '600',
    marginTop: 2,
  },
  signOutButton: {
    padding: 10,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  featuredCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuredImage: {
    width: 80,
    height: 80,
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featuredContent: {
    flex: 1,
    justifyContent: 'center',
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  featuredDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  featuredButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  featuredButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  activityList: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  activityText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#666',
  },
});
