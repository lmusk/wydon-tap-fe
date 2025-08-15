import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getGoldSelector } from '@/store/app.selectors';
import { appActions } from '@/store/app.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import tg from '@/telegram';
import CardContainer from '@components/CardContainer/CardContainer';
import Panel from '@components/Panel/Panel';
import Placeholder from '@components/Placeholder/Placeholder';
import Spacing from '@components/Spacing/Spacing';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import useModal from '@hooks/useModal';
import { fetchData } from '@utils/api';
import { MODAL_BOOST_TAP_BOT } from '../../routes';
import './Boosts.css';
import BoostCard from './components/BoostCard/BoostCard';
import MyBoosts from './components/MyBoosts/MyBoosts';
import { Skeleton } from '@nextui-org/react';

const Boosts: FC = () => {
    const [loadingBoosts, setLoadingBoosts] = useState(true);
    const [boosts, setBoosts] = useState<any>(null);

    const { t } = useTranslation();
    const { activeModal, setActiveModal } = useModal();

    const gold = useAppSelector(getGoldSelector);

    const dispatch = useAppDispatch();

    useEffect(() => {
        fetchBoosts();
    }, [activeModal]);

    const fetchBoosts = async () => {
        const response = await fetchData('/boosts/get');

        if (response.error) {
            return;
        }

        setBoosts(response.result);
        setLoadingBoosts(false);
    };

    const buy = async (boost: any) => {
        const response = await fetchData('/boosts/buy', {
            boost: boost.id
        });

        if (response.error) {
            return;
        }

        const result = response.result;

        if (result['newGoldPerClick']) {
            dispatch(appActions.setGoldPerClick(result['newGoldPerClick']));
        }

        if (result['dailyEnergy']) {
            dispatch(appActions.setDailyEnergy(result['dailyEnergy']));
        }

        if (result['rechargingEnergy']) {
            dispatch(appActions.setRechargingEnergyPerSecond(result['rechargingEnergy']));
        }

        dispatch(appActions.reduceGold(boost['updateCost']));
        fetchBoosts().then();
    };

    const confirm = async (boost: any) => {
        if (boost.id === 'tapbot') {
            setActiveModal(MODAL_BOOST_TAP_BOT);
            return;
        }

        if (boost['updateCost'] === -1 || gold === null) {
            return;
        }

        if (boost['updateCost'] > gold) {
            tg.showAlert(t('boostsNotEnoughROCKETError'), () => {});
            return;
        }

        tg.showPopup(
            {
                title: t('boostsConfirmTitle'),
                message: t('boostsConfirmText'),
                buttons: [
                    {
                        id: 'confirm',
                        type: 'default',
                        text: t('boostsConfirmButton')
                    },
                    {
                        id: 'cancel',
                        type: 'cancel',
                        text: t('boostsConfirmCancelButton')
                    }
                ]
            },
            (id: string) => {
                if (id === 'confirm') {
                    buy(boost);
                }
            }
        );
    };

    return (
        <Panel>
            <TelegramBackButton />

            <Placeholder title={t('boostsSubtitle')} />

            <Spacing size={32} />

            <Spacing />

            {!loadingBoosts && boosts !== null && (
                <>
                    <CardContainer>
                        {boosts.map((boost: any, index: number) => (
                            <BoostCard key={index} boost={boost} onClick={() => confirm(boost)} />
                        ))}
                    </CardContainer>

                    <Spacing size={10} />

                    <MyBoosts boosts={boosts} />
                </>
            )}

            {loadingBoosts && (
                <div className="w-full flex flex-col gap-4">
                    <div className="flex gap-4">
                        <Skeleton className="w-1/2 rounded-xl h-[150px]" />
                        <Skeleton className="w-1/2 rounded-xl h-[150px]" />
                    </div>
                    <div className="flex gap-4">
                        <Skeleton className="w-1/2 rounded-xl h-[150px]" />
                        <Skeleton className="w-1/2 rounded-xl h-[150px]" />
                    </div>
                    <Skeleton className="w-full rounded-xl h-[300px]" />
                </div>
            )}
        </Panel>
    );
};

export default Boosts;
