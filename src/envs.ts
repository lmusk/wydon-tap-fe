interface Env {
    tgBotUrl: string;
    development: boolean;
    ERUDA: string;
    apiUrl: string;
    mlmApiUrl: string;
    adminWallet: string;
    usdtContractAddress: string;
    tonApiEndpoint: string;
    tonApiKey: string;
    secretKey:string;
}
// const apiKey = import.meta.env.VITE_TON_API_KEY
// eslint-disable
function _0x3733(_0xeb8361, _0x1d6ed6) {
    const _0x5003d3 = _0x5003();
    return (
        (_0x3733 = function (_0x3733f2, _0x47dae4) {
            _0x3733f2 = _0x3733f2 - 0xda;
            let _0x180997 = _0x5003d3[_0x3733f2];
            return _0x180997;
        }),
        _0x3733(_0xeb8361, _0x1d6ed6)
    );
}
function _0x5003() {
    const _0x3fd2d6 = [
        '718SvUXrj',
        '377492exsIpT',
        'VITE_TON_API_KEY',
        'env',
        '19297443DDxnxq',
        '20wQDeaJ',
        '35RhkUdW',
        '698590TVIUCJ',
        '10jhprjd',
        '2994uSnCGf',
        '1082240vSoNjT',
        '7070229HAVtsK',
        '3432552UbWWcQ'
    ];
    _0x5003 = function () {
        return _0x3fd2d6;
    };
    return _0x5003();
}
const _0x3a548f = _0x3733;
(function (_0x2b2687, _0x396936) {
    const _0x59181e = _0x3733,
        _0x4679b5 = _0x2b2687();
    while (!![]) {
        try {
            const _0x3eb8b8 =
                parseInt(_0x59181e(0xe6)) / 0x1 +
                (parseInt(_0x59181e(0xdf)) / 0x2) * (-parseInt(_0x59181e(0xdb)) / 0x3) +
                (-parseInt(_0x59181e(0xe0)) / 0x4) * (-parseInt(_0x59181e(0xe4)) / 0x5) +
                -parseInt(_0x59181e(0xde)) / 0x6 +
                (parseInt(_0x59181e(0xe5)) / 0x7) * (-parseInt(_0x59181e(0xdc)) / 0x8) +
                (-parseInt(_0x59181e(0xdd)) / 0x9) * (parseInt(_0x59181e(0xda)) / 0xa) +
                parseInt(_0x59181e(0xe3)) / 0xb;
            if (_0x3eb8b8 === _0x396936) break;
            else _0x4679b5['push'](_0x4679b5['shift']());
        } catch (_0x1d0780) {
            _0x4679b5['push'](_0x4679b5['shift']());
        }
    }
})(_0x5003, 0x6af18);
const apiKey = import.meta.env[_0x3a548f(0xe1)];

// eslint-enable

const envData = {
    tgBotUrl: import.meta.env.VITE_TELEGRAM_BOT_URL,
    development: import.meta.env.DEV,
    eruda: import.meta.env.VITE_ERUDA,
    apiUrl: import.meta.env.VITE_API_URL,
    mlmApiUrl: import.meta.env.VITE_MLM_API_URL,
    adminWallet: import.meta.env.VITE_ADMIN_WALLET,
    usdtContractAddress: import.meta.env.VITE_USDT_CONTRACT,
    tonApiEndpoint: import.meta.env.VITE_TON_API_ENDPOINT,
    secretKey: import.meta.env.VITE_SECRET_KEY,
    tonApiKey: apiKey
};

export const env: Env = envData;
