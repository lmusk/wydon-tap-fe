import { FC, useState } from 'react';
import { Button, Input, Select, SelectItem } from '@nextui-org/react';
import { getUsdtSelector } from '@/store/app.selectors';
import { appActions } from '@/store/app.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import tg from '@/telegram';
import BottomLayout from '@components/BottomLayout/BottomLayout';
import Div from '@components/Div/Div';
import Panel from '@components/Panel/Panel';
import Placeholder from '@components/Placeholder/Placeholder';
import Spacing from '@components/Spacing/Spacing';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import { fetchData } from '@utils/api';
import { checkCryptoAddress } from '@utils/inputValidator';
import { t } from 'i18next';

const Withdrawal: FC = () => {
    const [loading, setLoading] = useState(false);

    const [amount, setAmount] = useState('');
    const [cryptoNetwork, setCryptoNetwork] = useState<any>('');
    const [cryptoAddress, setCryptoAddress] = useState('');

    const usdt = useAppSelector(getUsdtSelector);
    const dispatch = useAppDispatch();

    const formChange = (input: string, event: any, setter: React.Dispatch<any>) => {
        const value = event.target.value;

        switch (input) {
            case 'amount': {
                if (Number(value) < 1 || Number(value) > 1e6) {
                    return;
                }

                setter(value);
                break;
            }

            case 'cryptoAddress': {
                const regExp = /^[0-9a-fA-FTx]+$/;
                if (!regExp.test(value)) {
                    return;
                }

                if (value.length > 42) {
                    return;
                }

                setter(value);
                break;
            }
        }
    };

    const withdrawal = async () => {

        if (usdt === null) {
            return;
        }

        if (amount.length < 1) {
            return tg.showAlert('Specify the amount!');
        }

        if (cryptoNetwork.length < 1) {
            return tg.showAlert('Specify the network!');
        }

        if (cryptoAddress.length < 1) {
            return tg.showAlert('Specify the address!');
        }

        if (!checkCryptoAddress(cryptoAddress, cryptoNetwork)) {
            return tg.showAlert('Enter the correct address!');
        }

        if (Number(amount) > usdt) {
            return tg.showAlert("You don't have enough USDT on your balance!");
        }

        setLoading(true);

        const response = await fetchData('/user/withdrawal', {
            cryptoNetwork,
            cryptoAddress,
            token: 'usdt',
            amount: Number(amount)
        });

        setLoading(false);

        if (response.error) {
            return;
        }

        dispatch(appActions.setUsdt(usdt - Number(amount)));

        tg.showAlert('The withdrawal request has been created.');
    };

    return (
        <Panel>
            <TelegramBackButton />

            <Spacing size="15vh" />

            <Placeholder title="Withdrawal" />

            <Spacing size={32} />

            <Input
                type="number"
                size="sm"
                label={'Amount'}
                value={amount}
                onChange={(event) => formChange('amount', event, setAmount)}
            />

            <Spacing size={16} />

            <Select
                label="USDT network"
                size="sm"
                onChange={(event: any) => setCryptoNetwork(event.target.value)}
                value={cryptoNetwork}
            >
                <SelectItem key="trc20" value="trc20">
                    TRC20
                </SelectItem>

                <SelectItem key="bep20" value="bep20">
                    BEP20
                </SelectItem>
            </Select>

            <Spacing size={16} />

            <Input
                type="text"
                size="sm"
                label={'USDT address'}
                value={cryptoAddress}
                onChange={(event) => formChange('cryptoAddress', event, setCryptoAddress)}
            />

            <BottomLayout>
                <Div>
                    <Button color="primary" onClick={withdrawal} fullWidth isLoading={loading}>
                        {t('continue')}
                    </Button>
                </Div>
                <Spacing />
            </BottomLayout>
        </Panel>
    );
};

export default Withdrawal;
