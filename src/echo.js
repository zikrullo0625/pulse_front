import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

export const echo = new Echo({
    broadcaster: 'pusher',
    key: 'local',
    wsHost: '127.0.0.1',
    wsPort: 6001,
    forceTLS: false,
    disableStats: true,
    cluster: 'mt1',
    authEndpoint: 'http://127.0.0.1:8000/broadcasting/auth',
    enabledTransports: ['ws', 'wss'],
    auth: {
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('api_token'),
        }
    },
    encrypted: false,
});


echo.connector.pusher.connection.bind('connected', () => {
    console.log('WebSocket подключен!');
});