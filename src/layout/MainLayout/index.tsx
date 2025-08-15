import { FC, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';
import { fetchData } from '@/utils/api';
import { IFlashItem } from '@/types/flash';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { flashActions } from '@/store/flash.slice';
import { appActions } from '@/store/app.slice';
import { useTonConnect } from '@/hooks/useTonConnect';
import { getUserWallet } from '@/store/app.selectors';
import styles from './styles.module.scss';

const MainLayout: FC = () => {
    const dispatch = useAppDispatch();
    const { connected, userAddress } = useTonConnect();

    const areArraysEqual = (arr1: string[], arr2: string[]) => {
        if (arr1.length !== arr2.length) return false;

        return arr1.sort().every((value, index) => value === arr2.sort()[index]);
    };
    const savedWallet = useAppSelector(getUserWallet);
    const init = async () => {
        const { result } = await fetchData('/flashs/getList');
        if (result && result.openFlashes.length) {
            const openFlashIds = result.openFlashes.filter((flash: IFlashItem) => flash.openstatus === 'open');
            const flashIds = openFlashIds.map((flash: IFlashItem) => flash.flash_id);
            const storedFlashIds = JSON.parse(localStorage.getItem('flash_ids') || '[]');
            const hasBadge = areArraysEqual(flashIds, storedFlashIds);
            dispatch(flashActions.setHasBadge(!hasBadge));
        }
        const response = await fetchData('/user/getInfo');
        const { wallet } = response.result;
        dispatch(appActions.setWallet(wallet));
    };

    useEffect(() => {
        if (connected && userAddress) {
            if (!savedWallet || savedWallet !== userAddress) {
                dispatch(appActions.setWallet(userAddress));
            }
            fetchData('/user/updateWallet', {
                wallet: userAddress
            });
        }
    }, [userAddress]);

    useEffect(() => {
        init();
    }, []);

    return (
        <div className={styles['container']}>
            <Outlet />
            <NavBar />
        </div>
    );
};

export default MainLayout;
