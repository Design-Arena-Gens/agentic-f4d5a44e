'use client';

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { alertsFeed as initialAlerts } from '@/lib/mock-data';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') ?? 'http://localhost:4000';

type AlertPayload = {
  id: string;
  title: string;
  detail: string;
  time: string;
};

export function NotificationPanel() {
  const [alerts, setAlerts] = useState(initialAlerts);

  useEffect(() => {
    let socket: Socket | undefined;
    try {
      socket = io(`${SOCKET_URL}/realtime`, {
        transports: ['websocket'],
        auth: {
          token: typeof window !== 'undefined' ? localStorage.getItem('accessToken') : undefined
        }
      });
      socket.on('alert:new', (payload: AlertPayload) => {
        setAlerts(current => [payload, ...current].slice(0, 6));
      });
    } catch (error) {
      console.error('Socket connection failed', error);
    }
    return () => {
      socket?.disconnect();
    };
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-white">Live Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 overflow-y-auto pr-4">
        {alerts.map(alert => (
          <div key={alert.id} className="rounded-lg border border-white/5 bg-white/5 p-4">
            <div className="text-sm font-semibold text-white">{alert.title}</div>
            <p className="text-xs text-muted-foreground">{alert.detail}</p>
            <p className="mt-2 text-[11px] uppercase tracking-wide text-primary/80">{alert.time}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
