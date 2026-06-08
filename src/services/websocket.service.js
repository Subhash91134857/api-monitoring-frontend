import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import toast from 'react-hot-toast';

class WebSocketService {
    constructor() {
        this.client = null;
        this.connected = false;
        this.subscribers = new Map();
    }

    connect(onConnected, onDisconnected) {
        const token = localStorage.getItem('accessToken');
        const wsUrl = process.env.REACT_APP_WS_URL || 'ws://localhost:8080/ws';

        this.client = new Client({
            webSocketFactory: () => new SockJS(`${wsUrl}?token=${token}`),
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
            onConnect: () => {
                console.log('WebSocket connected');
                this.connected = true;
                if (onConnected) onConnected();
                this.subscribeToTopics();
            },
            onDisconnect: () => {
                console.log('WebSocket disconnected');
                this.connected = false;
                if (onDisconnected) onDisconnected();
            },
            onStompError: (frame) => {
                console.error('STOMP error:', frame);
            },
        });

        this.client.activate();
    }

    subscribeToTopics() {
        // Subscribe to health check updates
        this.subscribe('/topic/health-updates', (message) => {
            const data = JSON.parse(message.body);
            this.notifySubscribers('health-update', data);
        });

        // Subscribe to incident alerts
        this.subscribe('/topic/incident-alerts', (message) => {
            const data = JSON.parse(message.body);
            this.notifySubscribers('incident-alert', data);
            this.showNotification(data);
        });

        // Subscribe to dashboard updates
        this.subscribe('/topic/dashboard-updates', (message) => {
            const data = JSON.parse(message.body);
            this.notifySubscribers('dashboard-update', data);
        });
    }

    subscribe(destination, callback) {
        if (!this.client || !this.connected) {
            console.warn('WebSocket not connected');
            return null;
        }

        const subscription = this.client.subscribe(destination, (message) => {
            callback(JSON.parse(message.body));
        });

        return subscription;
    }

    addSubscriber(event, callback) {
        if (!this.subscribers.has(event)) {
            this.subscribers.set(event, []);
        }
        this.subscribers.get(event).push(callback);
    }

    removeSubscriber(event, callback) {
        if (this.subscribers.has(event)) {
            const callbacks = this.subscribers.get(event);
            const index = callbacks.indexOf(callback);
            if (index > -1) {
                callbacks.splice(index, 1);
            }
        }
    }

    notifySubscribers(event, data) {
        if (this.subscribers.has(event)) {
            this.subscribers.get(event).forEach(callback => callback(data));
        }
    }

    showNotification(data) {
        const { severity, title, message } = data;

        toast.custom((t) => (
            <div
                className={`notification-toast ${severity}`}
                style={{
                    background: severity === 'CRITICAL' ? '#f56565' :
                        severity === 'HIGH' ? '#ed8936' :
                            severity === 'MEDIUM' ? '#4299e1' : '#48bb78',
                    color: 'white',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    maxWidth: '350px',
                }}
            >
                <div>
                    <strong>{title}</strong>
                    <div style={{ fontSize: '0.85rem', marginTop: '4px' }}>{message}</div>
                </div>
            </div>
        ), {
            duration: 5000,
            position: 'top-right',
        });
    }

    disconnect() {
        if (this.client && this.connected) {
            this.client.deactivate();
            this.connected = false;
        }
    }

    send(destination, body) {
        if (this.client && this.connected) {
            this.client.publish({
                destination,
                body: JSON.stringify(body),
            });
        }
    }
}

export const wsService = new WebSocketService();