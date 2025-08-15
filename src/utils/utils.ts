import CryptoJS from 'crypto-js';

const copyTextOldFallback = (text: string) => {
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = text;
    document.body.appendChild(tempTextArea);
    tempTextArea.select();
    document.execCommand('copy');
    document.body.removeChild(tempTextArea);
};

export const copyText = async (text: string): Promise<boolean> => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        try {
            copyTextOldFallback(text);
            return true;
        } catch (err) {
            console.error('Failed to copy text:', err);
            return false;
        }
    }
};

export const getUnixTime = () => {
    return parseInt(String(new Date().getTime() / 1000));
};

export function capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export const getSocialIconByUrl = (url: string) => {
    if (url.includes('x.com') || url.includes('twitter.com')) {
        return 'social/twitter.png';
    }

    if (url.includes('t.me')) {
        return 'social/telegram.png';
    }

    if (url.includes('facebook.com')) {
        return 'social/facebook.png';
    }

    if (url.includes('youtu.be') || url.includes('youtube')) {
        return 'social/youtube.png';
    }

    return 'emoji/loudspeaker.png';
};

export function openLink(href: string, target = '_self') {
    window.open(href, target, 'noreferrer noopener');
}

export function addReturnStrategy(url: string, returnStrategy: 'back' | 'none'): string {
    const link = new URL(url);
    link.searchParams.append('ret', returnStrategy);
    link.searchParams.append('testnet', 'true');
    return link.toString();
}

export async function makeSignatureBase64(data: string) {
    const { publicKey, privateKey } = await window.crypto.subtle.generateKey(
        {
            name: 'RSASSA-PKCS1-v1_5',
            modulusLength: 2048,
            publicExponent: new Uint8Array([1, 0, 1]),
            hash: 'SHA-256',
        },
        true,
        ['sign', 'verify']
    );

    const exportedPublicKey = await window.crypto.subtle.exportKey('spki', publicKey);
    const exportedPrivateKey = await window.crypto.subtle.exportKey('pkcs8', privateKey);

    const pubKey = window.btoa(String.fromCharCode(...new Uint8Array(exportedPublicKey)))
    const priKey = window.btoa(String.fromCharCode(...new Uint8Array(exportedPrivateKey)))

    const importedPrivateKey = await window.crypto.subtle.importKey(
        'pkcs8',
        new Uint8Array(atob(priKey).split('').map(c => c.charCodeAt(0))),
        {
            name: 'RSASSA-PKCS1-v1_5',
            hash: 'SHA-256',
        },
        false,
        ['sign']
    );

    const signatureBuffer = await window.crypto.subtle.sign(
        'RSASSA-PKCS1-v1_5',
        importedPrivateKey,
        new TextEncoder().encode(data)
    );

    const signatureBase64 = window.btoa(String.fromCharCode(...new Uint8Array(signatureBuffer)));

    return { signatureBase64, pubKey };
}

export const encryptData = (data:string, secretKey:string) => {
    const cipherText = CryptoJS.AES.encrypt(data, secretKey).toString();
    return cipherText;
  };