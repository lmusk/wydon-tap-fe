import { FC } from 'react';
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import { getDailyEnergySelector, getRocketSelector } from '@/store/app.selectors';
import { appActions } from '@/store/app.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import tg from '@/telegram';
import Img from '@components/Img/Img';
import useModal from '@hooks/useModal';
import { fetchData } from '@utils/api';
import { MODAL_BOOST_ENERGY } from '../routes';

const ITEMS = [
    { id: 1, energy: 1000, cost: 1 },
    { id: 2, energy: 5000, cost: 4 },
    { id: 3, energy: 15000, cost: 10 }
];

const BoostEnergyModal: FC = ({}) => {
    const { t } = useTranslation();

    const { activeModal, setActiveModal } = useModal();
    const dailyEnergy = useAppSelector(getDailyEnergySelector);
    const rocket = useAppSelector(getRocketSelector);

    const dispatch = useAppDispatch();

    const availableEnergy = 15000 - ((dailyEnergy ?? 15000) - 15000);

    const buy = async (item: any, onClose: () => void) => {
        if (item.energy > availableEnergy || rocket === null) {
            return;
        }

        if (item.cost > rocket) {
            tg.showAlert(t('boostsNotEnoughROCKETError'));
            return;
        }

        const response = await fetchData('/boosts/upgrade', {
            boost: 'energy',
            id: item.id
        });

        if (response.error) {
            return;
        }

        dispatch(appActions.setDailyEnergy(dailyEnergy + item.energy));
        dispatch(appActions.reduceRocket(item.cost));

        onClose();
    };

    return (
        <Modal isOpen={activeModal === MODAL_BOOST_ENERGY} placement="bottom" onClose={() => setActiveModal(null)}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">ENERGY+</ModalHeader>
                        <ModalBody>
                            <p className="text-16-medium">
                                Выберите желаемое количество дополнительной энергии.
                                <br />
                                <br />
                                Доступно: {availableEnergy} / 15 000
                            </p>

                            <div>
                                {ITEMS.filter((item) => item.energy <= availableEnergy).map((item, index) => (
                                    <Button
                                        key={index}
                                        fullWidth
                                        color="secondary"
                                        style={{ marginTop: 8 }}
                                        //onPress={onClose}
                                        //onClick={() => confirm(onClose)}
                                        onClick={() => buy(item, onClose)}
                                    >
                                        <Img src="/images/emoji/lightning.png" style={{ height: 24 }} />
                                        {item.energy} — {item.cost} ROCKET
                                    </Button>
                                ))}
                            </div>
                        </ModalBody>
                        <ModalFooter></ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default BoostEnergyModal;
