import { FC, useEffect, useState } from 'react';
import { Button } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import { getUsdtSelector, getWptsSelector } from '@/store/app.selectors';
import { appActions } from '@/store/app.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import tg from '@/telegram';
import BottomLayout from '@components/BottomLayout/BottomLayout';
import Div from '@components/Div/Div';
import IconText from '@components/IconText/IconText';
import Panel from '@components/Panel/Panel';
import Spacing from '@components/Spacing/Spacing';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import { fetchData } from '@utils/api';
import { formatNumberWithSpaces } from '@utils/mathUtils';
import GoldRocketSwap from './components/GoldRocketSwap/GoldRocketSwap';

const GoldSwap: FC = () => {
    const [exchangeRate, setExchangeRate] = useState<number | null>(null);
    const [exchangeRateLoading, setExchangeRateLoading] = useState(false);

    const [rocketInput, setRocketInput] = useState('');

    const { t } = useTranslation();

    const wpts = useAppSelector(getWptsSelector);
    const usdt = useAppSelector(getUsdtSelector);
    const dispatch = useAppDispatch();

    useEffect(() => {
        fetchExchangeRate().then();
    }, []);

    const changeRocketInput = (event: any) => {
        const value = event.target.value;
        if (String(value).includes('.') || String(value).includes(',')) {
            return;
        }

        if (value.length > 5) {
            return;
        }

        if (Number(value) < 0) {
            return;
        }

        setRocketInput(value !== '' ? String(Math.floor(Number(value))) : value);
    };

    const fetchExchangeRate = async () => {
        /*setExchangeRateLoading(true);
        setExchangeRate(500000);
        setExchangeRateLoading(false);*/

        const response = await fetchData('/exchange/getRate');
        if (response.error) {
            return;
        }

        setExchangeRate(response.result['goldPerUSDT']);
    };

    const swap = async () => {
        if (wpts === null || exchangeRate === null || usdt === null) {
            return;
        }

        const rocketCount = Number(rocketInput);

        if (rocketCount < 1) {
            tg.showAlert(t('swapMinimum1ROCKETError'));
            return;
        }

        if (rocketCount > 99999) {
            return;
        }

        const needGold = Number(rocketCount * exchangeRate);
        if (needGold > wpts) {
            tg.showAlert(t('swapNotEnoughGoldError'));
            return;
        }

        const response = await fetchData('/exchange/swap', {
            usdtCount: rocketCount
        });

        if (response.error) {
            tg.showAlert('[Swap] Server return error');
            return;
        }

        dispatch(appActions.setUsdt(usdt + rocketCount));
        dispatch(appActions.reduceWpts(needGold));
        setRocketInput('');

        // tg.showPopup({ message: t('swapSuccessAlert') })
        tg.showAlert(t('swapSuccessAlert'));
    };

    return (
        <Panel>
            <TelegramBackButton />

            <Spacing size="15vh" />

            <IconText
                size="balance1"
                imgPath="/images/coins/wydon.png"
                text={`${formatNumberWithSpaces(wpts ?? 0)} WPTS`}
                stretched
            />

            <Spacing size={16} />

            <IconText
                size="balance2"
                imgPath="/images/coins/usdt.png"
                text={`${formatNumberWithSpaces(usdt ?? 0)} USDT`}
                stretched
            />

            <Spacing size={50} />
            <GoldRocketSwap
                exchangeRate={exchangeRate}
                changeRocketInputValue={(value) => changeRocketInput(value)}
                rocketInputValue={rocketInput}
            />

            <BottomLayout>
                <Div>
                    <Button size="lg" disabled={exchangeRate === null} color="primary" onClick={swap} fullWidth>
                        {t('swapButton')}
                    </Button>
                </Div>
                <Spacing />
            </BottomLayout>
        </Panel>
    );
};

export default GoldSwap;
