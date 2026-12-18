import { useEffect, useState } from 'react';
import {
  getDocFromServer,
  onSnapshot,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { liveStatusRef } from '../firebase';

export function useLiveProgram() {
  const [rawActiveEventId, setRawActiveEventId] = useState(null);
  const [rawActiveService, setRawActiveService] = useState(null);
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isServerSynced, setIsServerSynced] = useState(false);

  const [isAdmin] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const key = params.get('admin');
    return Boolean(key && key === import.meta.env.VITE_ADMIN_KEY);
  });

  // Track browser online / offline transitions
  useEffect(() => {
    let active = true;

    const handleOffline = () => {
      setIsOnline(false);
      setIsServerSynced(false);
    };

    const handleOnline = async () => {
      setIsOnline(true);
      if (!liveStatusRef) return;

      try {
        const snapshot = await getDocFromServer(liveStatusRef);
        if (!active) return;

        if (snapshot.exists()) {
          const data = snapshot.data();
          setRawActiveEventId(data.activeEventId || null);
          setRawActiveService(data.activeService || null);
        } else {
          setRawActiveEventId(null);
          setRawActiveService(null);
        }
        setIsServerSynced(true);
      } catch {
        // Still no real internet — stay in default offline state
        if (active) setIsServerSynced(false);
      }
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      active = false;
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  // Live Firestore listener
  useEffect(() => {
    if (!liveStatusRef) return;

    const unsubscribe = onSnapshot(
      liveStatusRef,
      { includeMetadataChanges: true },
      (snapshot) => {
        const fromStaleCache =
          snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites;

        if (fromStaleCache) {
          setIsServerSynced(false);
          return;
        }

        if (snapshot.exists()) {
          const data = snapshot.data();
          setRawActiveEventId(data.activeEventId || null);
          setRawActiveService(data.activeService || null);
        } else {
          setRawActiveEventId(null);
          setRawActiveService(null);
        }
        setIsServerSynced(true);
      },
      (error) => {
        console.error('Live sync error:', error);
        setIsServerSynced(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const setLiveEvent = async (serviceKey, eventId) => {
    if (!isAdmin || !liveStatusRef || !isOnline) return;
    try {
      await setDoc(liveStatusRef, {
        activeService: serviceKey,
        activeEventId: eventId,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Failed to update live event:', error);
    }
  };

  const resetLiveEvent = async () => {
    if (!isAdmin || !liveStatusRef || !isOnline) return;
    try {
      await setDoc(liveStatusRef, {
        activeService: null,
        activeEventId: null,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Failed to reset live event:', error);
    }
  };

  const isLiveConnected = isOnline && isServerSynced;

  return {
    activeEventId: isLiveConnected ? rawActiveEventId : null,
    activeService: isLiveConnected ? rawActiveService : null,
    isAdmin,
    isOnline,
    setLiveEvent,
    resetLiveEvent,
  };
}