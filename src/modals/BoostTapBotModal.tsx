import { FC, useState } from 'react';
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Slider } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import { getDailyEnergySelector, getGoldSelector } from '@/store/app.selectors';
import { appActions } from '@/store/app.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import tg from '@/telegram';
import useModal from '@hooks/useModal';
import { fetchData } from '@utils/api';
import { formatNumberWithSpaces } from '@utils/mathUtils';
import { MODAL_BOOST_TAP_BOT } from '../routes';

const COST_PER_HOUR = 25e3;

const BoostTapBotModal: FC = ({}) => {
    const [duration, setDuration] = useState(1);

    const { t } = useTranslation();

    const { activeModal, setActiveModal } = useModal();

    const dispatch = useAppDispatch();

    const dailyEnergy = useAppSelector(getDailyEnergySelector);
    const gold = useAppSelector(getGoldSelector);

    const availableEnergy = 15000 - ((dailyEnergy ?? 15000) - 15000);

    const buy = async (onClose: () => void) => {
        if (gold === null) {
            return;
        }

        const cost = COST_PER_HOUR * duration;

        if (cost > gold) {
            tg.showAlert(t('boostsNotEnoughROCKETError'));
            return;
        }

        const response = await fetchData('/boosts/autoclick', { duration });

        if (response.error) {
            return;
        }

        dispatch(appActions.setAutoClickEndTime(response.result['autoclickEndTime']));

        dispatch(appActions.reduceGold(cost));

        onClose();
    };

    return (
        <Modal isOpen={activeModal === MODAL_BOOST_TAP_BOT} placement="center" onClose={() => setActiveModal(null)}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">{t('tapBot')}</ModalHeader>
                        <ModalBody>
                            <Slider
                                label={t('duration')}
                                step={1}
                                maxValue={48}
                                minValue={1}
                                defaultValue={1}
                                className="max-w-md"
                                value={duration}
                                onChange={(value: any) => setDuration(value)}
                                getValue={(duration) => `${duration} h`}
                            />
                        </ModalBody>
                        <ModalFooter>
                            <Button fullWidth color="primary" onClick={() => buy(onClose)}>
                                {`${t('buyFor')} ${formatNumberWithSpaces(COST_PER_HOUR * duration)}`}
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default BoostTapBotModal;
