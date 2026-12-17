import { useEffect, useState } from 'react';
import { onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { liveStatusRef } from '../firebase';

export function useLiveProgram() {
  const [activeEventId, setActiveEventId] = useState(null);
  const [activeService, setActiveService] = useState(null);

  // Check if current device opened the link with ?admin=<VITE_ADMIN_KEY>
  const [isAdmin] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const key = params.get('admin');
    return Boolean(key && key === import.meta.env.VITE_ADMIN_KEY);
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(
      liveStatusRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setActiveEventId(data.activeEventId || null);
          setActiveService(data.activeService || null);
        }
      },
      (error) => {
        console.error('Live sync error:', error);
      }
    );

    return () => unsubscribe();
  }, []);

  const setLiveEvent = async (serviceKey, eventId) => {
    if (!isAdmin) return;
    await setDoc(
      liveStatusRef,
      {
        activeService: serviceKey,
        activeEventId: eventId,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  };

  return { activeEventId, activeService, isAdmin, setLiveEvent };
}