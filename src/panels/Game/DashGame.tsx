import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { encryptData, makeSignatureBase64 } from "@/utils/utils";
import { fetchData } from "@/utils/api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { appActions } from '@/store/app.slice';
import { getFreeticketSelector, getWptsSelector, getScreenMode } from "@/store/app.selectors";
import { env } from "@/envs";

const DashGame = () => {
    const iframeRef = useRef<any>(null);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const wpts = useAppSelector(getWptsSelector);
    const freeTicket = useAppSelector(getFreeticketSelector);
    const screenMode = useAppSelector(getScreenMode);

    useEffect(() => {
        const handleMessage = async (event: any) => {
            if (iframeRef.current) {
                const data = event.data;
                if (data.type === 'save_level') {
                    updateLevel(data.currentLevel);
                    iframeRef.current.contentWindow.postMessage({ type: 'continue_game', status: true }, "*");
                }
                if (data.type === 'get_reward') {
                    const rewardResponse = await getRewards(data.level);
                    const reward = rewardResponse['wpts'] === 0 ? rewardResponse['free_tickets'] : rewardResponse['wpts'];
                    iframeRef.current.contentWindow.postMessage({ type: 'reward', reward }, "*");
                }
                if (data.type === 'get_info') {
                    const level = await getInfo();
                    iframeRef.current.contentWindow.postMessage({ type: 'level', dashLevel: level }, "*");
                    iframeRef.current.contentWindow.postMessage({ type: 'full_screen', screen_mode: screenMode }, "*")
                }

                if (data.type === 'back') {
                    navigate('/');
                }
            }
        };

        window.addEventListener('message', handleMessage);

        return () => {
            window.removeEventListener('message', handleMessage);
        };
    }, [screenMode]);

    const getRewards = async (level: number) => {
        try {
            const data = JSON.stringify({ level });
            const { signatureBase64, pubKey } = await makeSignatureBase64(data);
            const encryptedData = encryptData(data, env.secretKey);
            console.log(level);
            const response = await fetchData('/dashGame/getReward', {
                encryptedData,
                signatureBase64,
                pubKey
            });

            // test commit
            if (response.result.status === false) {
                return await getRewards(level);
            } else {
                return response.result.rewards;
            }
        } catch (error) {
            console.log("Get Rewards Error:", error);
            getRewards(level);
        }
    }

    const updateLevel = async (currentLevel: number) => {
        const data = JSON.stringify({ currentLevel });
        const { signatureBase64, pubKey } = await makeSignatureBase64(data);
        const encryptedData = encryptData(data, env.secretKey);

        const response = await fetchData('/dashGame/updateInfo', {
            encryptedData,
            signatureBase64,
            pubKey
        });

        if (!response.result) return;

        const result = response.result;
        if (result.status) {
            dispatch(appActions.setFreeTicket(result.free_tickets + freeTicket));
            dispatch(appActions.setWpts(result.wpts + wpts));
        }
    };

    const getInfo = async () => {
        const response = await fetchData('/dashGame/getInfo');
        return response.result.dashLevel;
    }

    return (
        <iframe
            ref={iframeRef}
            title="Candy Dash Game"
            src={`/games/dash/index.html`}
            style={{ width: '100%', height: '100vh', border: 'none', zIndex: '101', position: 'relative' }}
        />
    )
}

export default DashGame;