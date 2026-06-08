import React, { createContext, useContext, useEffect, useState } from 'react';
import { wsService } from '../services/websocket.service';
import { useAuth } from './AuthContext';

const WebSocketContext = createContext();

export const useWebSocket = () => {
    const context = useContext(WebSocketContext);
    if (!context) {
        throw new Error('useWebSocket must be used within WebSocketProvider');
    }
    return context;
};

export const WebSocketProvider = ({ children }) => {
    const { isAuthenticated } = useAuth();
    const [connected, setConnected] = useState(false);
    const [latestHealthUpdate, setLatestHealthUpdate] = useState(null);
    const [latestIncidentAlert, setLatestIncidentAlert] = useState(null);

    useEffect(() => {
        if (isAuthenticated) {
            wsService.connect(
                () => setConnected(true),
                () => setConnected(false)
            );

            wsService.addSubscriber('health-update', (data) => {
                setLatestHealthUpdate(data);
            });

            wsService.addSubscriber('incident-alert', (data) => {
                setLatestIncidentAlert(data);
            });

            return () => {
                wsService.disconnect();
            };
        }
    }, [isAuthenticated]);

    const subscribe = (event, callback) => {
        wsService.addSubscriber(event, callback);
        return () => wsService.removeSubscriber(event, callback);
    };

    const value = {
        connected,
        latestHealthUpdate,
        latestIncidentAlert,
        subscribe,
    };

    return (
        <WebSocketContext.Provider value={value}>
            {children}
        </WebSocketContext.Provider>
    );
};