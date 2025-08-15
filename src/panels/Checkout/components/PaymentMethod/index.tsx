import { FC, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RadioGroup } from '@nextui-org/react';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/Button';
import Section from '@/components/Section';
import { USDT_MASTER_ADDRESS, useTonConnect } from '@/hooks/useTonConnect';
import { ROUTE_CHECKOUT_FAILED, ROUTE_CHECKOUT_SUCCESS } from '@/routes';
import { getDiscountSelector, getFreeticketSelector, getWptsSelector } from '@/store/app.selectors';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { IFlashItem } from '@/types/flash';
import { fetchData } from '@/utils/api';
import { useToast } from '@/utils/context/ToastrContext';
import Discount from '../Discount';
import Item from '../Item';
import Total from '../Total';
import { CustomRadio } from './CustomRadioGroup';
import { appActions } from '@/store/app.slice';
import { flashActions } from '@/store/flash.slice';
import { formatDecimal, formatNumberWithSpaces } from '@/utils/formatTypes';
import { fetchTokenBalance, fetchTonBalance } from '@/utils/ton';
import { makeSignatureBase64 } from '@/utils/utils';

type IProps = {
    flash: IFlashItem;
    count: number;
    expireTime: boolean;
};

const PaymentMethod: FC<IProps> = ({ flash, count, expireTime }) => {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const dispatch = useAppDispatch();
    const { t } = useTranslation();

    const discount = useAppSelector(getDiscountSelector);
    const freeticket = useAppSelector(getFreeticketSelector);
    const wptsAmount = useAppSelector(getWptsSelector);

    const { sendTon, sendUsdt, walletAddress } = useTonConnect();

    const [selected, setSelected] = useState<string>('usdt');
    const [walletOption, setWalletOption] = useState<string>('usdt');
    const [loading, setLoading] = useState<boolean>(false);
    const [totalAmount, setTotalAmount] = useState<number>(0);
    const [tonPrice, setTonPrice] = useState<number>(0);
    const [activeFreeticket, setActiveFreeticket] = useState<number>(0);
    const [activeDiscount, setActiveDiscount] = useState<boolean>(false);
    const [tonBalance, setTonBalance] = useState<number>(0);
    const [usdtBalance, setUsdtBalance] = useState<number>(0);

    const [getBalanceState, setGetBalanceState] = useState<boolean>(false);
    const [reserved, setReserved] = useState<boolean>(false);

    const initPrice = useCallback(async () => {
        if (!walletAddress) return;
        // get Ton Balance
        const _tonBalance = await fetchTonBalance(walletAddress.toString());
        setTonBalance(_tonBalance);
        // get USDT balance
        const _usdtBalance = await fetchTokenBalance(walletAddress.toString(), USDT_MASTER_ADDRESS.toString());
        setUsdtBalance(_usdtBalance);

        setGetBalanceState(true);
    }, [walletAddress]);

    const initGetTonPrice = async () => {
        const response = await fetchData('/flashs/reserveTicket', { flash_id: flash.flash_id, count });
        if (response.result && response.result.status) {
            setTonPrice(response.result.price);
            setReserved(true);
        } else {
            addToast(``, t(response.result.err) || t('networkError'));
        }
    };

    useEffect(() => {
        initGetTonPrice();
        initPrice();
    }, []);

    useEffect(() => {
        let _amount = 0;
        let _count = count;

        if (activeFreeticket) {
            _count -= activeFreeticket;
        }
        if (activeDiscount) {
            if (_count > 0) {
                _amount = flash.estprice * (_count > 1 ? _count - 1 : 0);
                _amount += (flash.estprice * (100 - (discount || 0))) / 100;
            }
        } else {
            _amount = flash.estprice * _count;
        }
        setTotalAmount(_amount);
    }, [activeFreeticket, activeDiscount]);

    const fetchUserInfo = useCallback(async () => {
        const response = await fetchData('/user/getInfo');
        const { level, discount, freeticket, dailyEnergy, energyLeft, goldPerClick, gold, wpts } = response.result;

        dispatch(appActions.setDailyEnergy(dailyEnergy));
        dispatch(appActions.setEnergyLeft(energyLeft));
        dispatch(appActions.setGoldPerClick(goldPerClick));
        dispatch(appActions.setGold(gold));
        dispatch(appActions.setLevel(level));
        dispatch(appActions.setDiscount(discount));
        dispatch(appActions.setFreeTicket(freeticket));
        dispatch(appActions.setWpts(wpts));
    }, [dispatch]);

    const payNow = async () => {
        try {
            setLoading(true);

            // let tx = 'test transaction';
            let tx = 'init transaction';
            let payAmount = 0;
            if (count - activeFreeticket > 0) {
                if (walletOption === 'ton') {
                    const tonAmount = Math.ceil(totalAmount * tonPrice * 1000000000);
                    if (tonBalance < tonAmount) {
                        throw new Error('Insufficient Ton balance!');
                    }

                    console.log(tonBalance, tonAmount, 'ton')

                    tx = await sendTon(tonAmount);
                    payAmount = tonAmount / 1000000000;
                } else if (walletOption === 'usdt') {
                    const usdtAmount = Math.ceil(totalAmount * 1000000);
                    if (usdtBalance < usdtAmount) {
                        throw new Error('Insufficient USDT balance!');
                    }

                    console.log(usdtBalance, usdtAmount, 'usdt')

                    tx = await sendUsdt(usdtAmount);
                    payAmount = usdtAmount / 1000000;
                } else if (walletOption === 'wpts') {
                    const nativePrice = (totalAmount / flash.estprice) * 30000;
                    if (!wptsAmount || nativePrice > wptsAmount) {
                        setLoading(false);
                        throw new Error('Your WPTS is not enough');
                    }

                    tx = 'wpts transaction';
                    payAmount = nativePrice;
                }
            } else {
                tx = 'freeticket transaction';
            }

            const sendData = {
                id: flash.flash_id,
                count,
                activeFreeticket,
                activeDiscount,
                type: walletOption,
                tx,
                payAmount
            }

            const {signatureBase64,pubKey} = await makeSignatureBase64(JSON.stringify(sendData));

            const response = await fetchData('/flashs/buyTicket', {
                id: flash.flash_id,
                count,
                activeFreeticket,
                activeDiscount,
                type: walletOption,
                tx,
                payAmount,
                signatureBase64,
                pubKey
            });

            await fetchUserInfo();

            setLoading(false);
            if (response.result && response.result.status) {
                dispatch(flashActions.setCheckout(response.result.data));

                addToast(t('congratulations'), t('successPurchase'));
                navigate(ROUTE_CHECKOUT_SUCCESS);
            } else {
                addToast(``, t('failedPurchase'));
                navigate(ROUTE_CHECKOUT_FAILED);
            }
        } catch (error: any) {
            console.log(error.message, 'error');
            setLoading(false);
            addToast(``, t(error.message));
        }
    };

    return (
        <>
            <Section>
                <div className="flex flex-col gap-2.5">
                    <Item flash={flash} count={count} />
                    <div className="w-full h-px bg-[#e0e0e0] my-2.5" />
                    <Discount
                        flash={flash}
                        discount={discount}
                        count={count}
                        freeticket={freeticket}
                        activeFreeticket={activeFreeticket}
                        activeDiscount={activeDiscount}
                        setActiveDiscount={setActiveDiscount}
                        setActiveFreeticket={setActiveFreeticket}
                    />
                    <div className="w-full h-px bg-[#e0e0e0] my-2.5" />
                    <Total
                        totalAmount={count * flash.estprice}
                        activeFreeticket={activeFreeticket}
                        activeDiscount={activeDiscount}
                        estprice={flash.estprice}
                        discount={discount}
                        realAmount={totalAmount}
                    />
                </div>
            </Section>
            <Section>
                <RadioGroup
                    label={t('paymentMethod')}
                    description={t('selectPaymentMethod')}
                    className="w-full"
                    defaultValue={selected}
                >
                    <div className="flex flex-col gap-2 bg-white px-2 py-3 rounded-3xl">
                        <CustomRadio
                            className="pointer-events-none"
                            title={t('wallet')}
                            nativePrice={''}
                            usdPrice={''}
                            img="/images/coins/wallet.png"
                            value={walletOption === 'usdt' ? 'usdt' : 'ton'}
                            onClick={() => {
                                setSelected('wallet');
                                setWalletOption('wallet');
                            }}
                        />
                        <div className={`ml-4 gap-2 flex flex-col`}>
                            <CustomRadio
                                title="USDT"
                                nativePrice={formatDecimal(totalAmount)}
                                usdPrice={totalAmount}
                                img="/images/coins/usdt.png"
                                value="usdt"
                                onClick={() => {
                                    setWalletOption('usdt');
                                    setSelected('wallet');
                                }}
                                disabled={selected === 'wpts' || selected === 'credit'}
                            />
                            <CustomRadio
                                title="TON"
                                nativePrice={formatDecimal(totalAmount * tonPrice)}
                                usdPrice={totalAmount}
                                img="/images/coins/ton.png"
                                value="ton"
                                onClick={() => {
                                    setWalletOption('ton');
                                    setSelected('wallet');
                                }}
                                disabled={walletOption === 'wpts' || walletOption === 'credit'}
                            />
                        </div>
                    </div>
                    {/* <CustomRadio
                        title="WPTS"
                        nativePrice={formatNumberWithSpaces(
                            Number(((totalAmount / flash.estprice) * 30000).toFixed(2))
                        )}
                        usdPrice={totalAmount}
                        img="/images/coins/wydon.png"
                        value="wpts"
                        onClick={() => {
                            setWalletOption('wpts');
                            setSelected('wpts');
                        }}
                    /> */}
                    <CustomRadio
                        title={t("Card debit/credit")}
                        nativePrice={''}
                        usdPrice={''}
                        img="/images/coins/credit.png"
                        value="credit"
                        coming
                        onClick={() => {
                            setWalletOption('');
                            setSelected('credit');
                        }}
                        disabled={true}
                        className="pointer-events-none"
                    />
                </RadioGroup>
                <Button
                    disabled={expireTime}
                    className="mt-10"
                    onClick={payNow}
                    fullWidth
                    isLoading={loading || !getBalanceState || !reserved}
                >
                    {count - activeFreeticket > 0 ? t('payNow') : t('freePurchase')}
                </Button>
                <div className="flex justify-center mt-2 w-full">
                    <p className="w-[80%] text-[10px] text-[#B00000] text-center font-bold">{t('waitPayment')}</p>
                </div>
            </Section>
        </>
    );
};

export default PaymentMethod;
