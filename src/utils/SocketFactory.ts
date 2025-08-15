import { io, Socket } from 'socket.io-client';
import { env } from '../envs';

export interface SocketInterface {
    socket: Socket;
}

export class SocketConnection implements SocketInterface {
    public socket: Socket;
    public socketEndpoint = env.apiUrl;
    // public socketEndpoint = env.development ? 'http://localhost:3000' : env.apiUrl;
    // The constructor will initialize the Socket Connection
    constructor() {
        this.socket = io(this.socketEndpoint, {
            autoConnect: false,
            reconnectionDelayMax: 10000,
            auth: {
                launchParams: env.development
                    ? 'query_id=AAEfTV5AAwAAAB9NXkBh0sxq&user=%7B%22id%22%3A6890186873%2C%22first_name%22%3A%22Lin%22%2C%22last_name%22%3A%22%28Softvision%29%22%2C%22username%22%3A%22lin108_softvision%22%2C%22language_code%22%3A%22en%22%2C%22is_premium%22%3Atrue%2C%22allows_write_to_pm%22%3Atrue%2C%22photo_url%22%3A%22https%3A%5C%2F%5C%2Ft.me%5C%2Fi%5C%2Fuserpic%5C%2F320%5C%2FsH6lnAKm8XwcH7btXVpTIfF3PYUMxA0qGoN4-MfxQy2dlOYDmwjLor6QpplzUV-I.svg%22%7D&auth_date=1748586624&signature=pXXTpG4Oj2X55TIVSn4tT5xr8pzC7zq2Je_yOEwPVNIx-qEk9CaAgxQNmFrrS19SWXRhvh6KApwtf1pp3HN0Dw&hash=138a5e3f366242d1d1c3e22353fea8a75ef9ba1470c0bb901f7f755258724576'
                    : window.Telegram.WebApp.initData,
                userId: env.development ? 6890186873 : window.Telegram.WebApp.initDataUnsafe.user?.id,
                version: `v1`
            },
            transports: ['websocket'] // web transport
        });
    }
}

let socketConnection: SocketConnection | undefined;

// The SocketFactory is responsible for creating and returning a single instance of the SocketConnection class
// Implementing the singleton pattern
class SocketFactory {
    public static create(): SocketConnection {
        if (!socketConnection) {
            socketConnection = new SocketConnection();
        }
        return socketConnection;
    }
}

export default SocketFactory;
