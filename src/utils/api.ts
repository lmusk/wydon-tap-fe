import axios from 'axios';
import tg from '@/telegram';
import { env } from '../envs';

export const getUrl = () => {
    return env.apiUrl + '/v1';
    // return env.development ? "/v1" : env.apiUrl + "/v1";
};

export const getImageUrl = (filename: string) => {
    return getUrl() + '/file/' + filename;
};

export const getTelegramImageUrl = (fileId: string) => {
    return getUrl() + '/telegramFile/' + fileId;
};

export const fetchData = async (route: string, options: any = {}) => {
    const initData = env.development
        ? 'query_id=AAEfTV5AAwAAAB9NXkBh0sxq&user=%7B%22id%22%3A6890186873%2C%22first_name%22%3A%22Lin%22%2C%22last_name%22%3A%22%28Softvision%29%22%2C%22username%22%3A%22lin108_softvision%22%2C%22language_code%22%3A%22en%22%2C%22is_premium%22%3Atrue%2C%22allows_write_to_pm%22%3Atrue%2C%22photo_url%22%3A%22https%3A%5C%2F%5C%2Ft.me%5C%2Fi%5C%2Fuserpic%5C%2F320%5C%2FsH6lnAKm8XwcH7btXVpTIfF3PYUMxA0qGoN4-MfxQy2dlOYDmwjLor6QpplzUV-I.svg%22%7D&auth_date=1732607057&signature=pXXTpG4Oj2X55TIVSn4tT5xr8pzC7zq2Je_yOEwPVNIx-qEk9CaAgxQNmFrrS19SWXRhvh6KApwtf1pp3HN0Dw&hash=1fc2b7b7c7398e4dca769c5998ce4a5d260b7ac255aaedfffd4da567c8b6d7d8'
        : window['Telegram']['WebApp']['initData'];
    const url = getUrl() + route;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Access-Control-Allow-Origin': 'true',
                'Content-Type': !options.file ? 'application/json' : 'multipart/form-data',
                'launch-params': initData,
                'x-timestamp': `${new Date().valueOf()}`
            },
            body: JSON.stringify(options)
        });

        const result = await response.json();
        if (result.status !== 'ok') {
            return { result: null, error: result.payload };
        }

        return { result: result.payload, error: null };
    } catch (error) {
        return { result: null, error: error };
    }
};

export const fetchDataAxios = async (route: string, options: any = {}) => {
    const initData = env.development
        ? 'query_id=AAEfTV5AAwAAAB9NXkBh0sxq&user=%7B%22id%22%3A6890186873%2C%22first_name%22%3A%22Lin%22%2C%22last_name%22%3A%22%28Softvision%29%22%2C%22username%22%3A%22lin108_softvision%22%2C%22language_code%22%3A%22en%22%2C%22is_premium%22%3Atrue%2C%22allows_write_to_pm%22%3Atrue%2C%22photo_url%22%3A%22https%3A%5C%2F%5C%2Ft.me%5C%2Fi%5C%2Fuserpic%5C%2F320%5C%2FsH6lnAKm8XwcH7btXVpTIfF3PYUMxA0qGoN4-MfxQy2dlOYDmwjLor6QpplzUV-I.svg%22%7D&auth_date=1732607057&signature=pXXTpG4Oj2X55TIVSn4tT5xr8pzC7zq2Je_yOEwPVNIx-qEk9CaAgxQNmFrrS19SWXRhvh6KApwtf1pp3HN0Dw&hash=1fc2b7b7c7398e4dca769c5998ce4a5d260b7ac255aaedfffd4da567c8b6d7d8'
        : tg.initData;

    const url = getUrl() + route;

    const formData = new FormData();
    Object.keys(options).forEach((key) => {
        formData.append(key, options[key]);
    });

    try {
        const response = await axios.post(url, formData, {
            method: 'POST',
            headers: {
                'Content-Type': 'multipart/form-data',
                'launch-params': initData
            }
        });

        const result = await response.data;
        if (result.status !== 'ok') {
            return { result: null, error: result.payload };
        }

        return { result: result.payload, error: null };
    } catch (error) {
        return { result: null, error: error };
    }
};
