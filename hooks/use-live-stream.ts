import { useState, useEffect } from 'react';

export interface FarmerData {
  id: string;
  agentId: string;
  region: string;
  syncTime: string;
  size: number;
}

export interface BotQuery {
  id: string;
  category: 'weather' | 'market' | 'disease';
  query: string;
  timestamp: string;
}

export interface ChartData {
  time: string;
  syncHz: number;
}

export interface SystemEvent {
  id: string;
  time: string;
  type: 'system' | 'critical' | 'alert';
  title: string;
  description: string;
}

export function useLiveStream() {
  const [activeSyncs, setActiveSyncs] = useState(1284);
  const [botInquiries, setBotInquiries] = useState(8432);
  
  // For the area chart
  const [chartData, setChartData] = useState<ChartData[]>(() => {
    // Generate initial 20 data points
    return Array.from({ length: 20 }).map((_, i) => ({
      time: `-${(20 - i) * 3}s`,
      syncHz: Math.floor(Math.random() * 40) + 10,
    }));
  });

  const [recentEvents, setRecentEvents] = useState<SystemEvent[]>([
    {
      id: '1',
      time: '02:18 PM',
      type: 'critical',
      title: 'New critical alert: Locust swarm in East Africa',
      description: 'Satellite imaging confirms high density movement toward the Kenya border.',
    },
    {
      id: '2',
      time: '02:15 PM',
      type: 'system',
      title: 'Flutter App synced 50 offline records',
      description: 'Batch synchronization complete for Agent ID: #4492.',
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Update numbers slightly to simulate life
      setActiveSyncs((prev) => prev + Math.floor(Math.random() * 5) - 2);
      setBotInquiries((prev) => prev + Math.floor(Math.random() * 3));

      // Push new chart data
      setChartData((prev) => {
        const nextTime = new Date().toLocaleTimeString([], {
          hour: '2-digit', 
          minute: '2-digit', 
          second: '2-digit'
        });
        const newData = [...prev.slice(1)];
        newData.push({
          time: nextTime, // Dynamic timestamp
          syncHz: Math.floor(Math.random() * 60) + 10,
        });
        return newData;
      });

      // Occasionally add a new event (10% chance per tick)
      if (Math.random() > 0.9) {
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const newEventTypes: ('system' | 'alert' | 'critical')[] = ['system', 'system', 'alert'];
        const type = newEventTypes[Math.floor(Math.random() * newEventTypes.length)];
        
        const eventTemplates = {
          system: [
            { title: 'IoT Sensor Node Online', desc: 'Node #882 in Vietnam (Mekong) reconnected.' },
            { title: 'Partial App Sync', desc: '20 records synced for Agent ID: #1105.' }
          ],
          alert: [
            { title: 'Rainfall anomaly detected', desc: 'Unexpected heavy rainfall in Region Y.' }
          ],
          critical: [
            { title: 'Irrigation Failure', desc: 'Main pump pressure drop detected in Sector 7.' }
          ]
        };

        const template = eventTemplates[type][Math.floor(Math.random() * eventTemplates[type].length)];

        setRecentEvents((prev) => {
          return [{
            id: Math.random().toString(36).substring(7),
            time: timeString,
            type,
            title: template.title,
            description: template.desc
          }, ...prev].slice(0, 50); // Keep last 50
        });
      }
    }, 3000); // Pulse every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return { activeSyncs, botInquiries, chartData, recentEvents };
}
