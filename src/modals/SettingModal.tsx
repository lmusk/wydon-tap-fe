import { FC } from 'react';
import { Modal, ModalContent } from '@nextui-org/react';

import useModal from '@hooks/useModal';
import { useAppSelector } from '@/store/hooks';
import { getScreenMode } from '@/store/app.selectors';

import { MODAL_LANGUAGE, MODAL_SETTING } from '../routes';
import "./taskmodal.css";
import { Link } from 'react-router-dom';

const SettingModal: FC = ({ }) => {
    const { activeModal, setActiveModal } = useModal();
    const screenMode = useAppSelector(getScreenMode);

    const goToModal = () => {
        setActiveModal(MODAL_LANGUAGE);
    };

    return (
        <Modal isOpen={activeModal === MODAL_SETTING} placement="top" onClose={() => setActiveModal(null)}>
            <ModalContent className='bg-transparent rounded-none shadow-none'>
                {(onClose) => (
                    <div className='w-full flex justify-end'>
                        <div className={`relative bg-white rounded-lg py-3 flex flex-col gap-3 px-5 ${screenMode ? 'mt-28' : 'mt-3'} mr-3`}>
                            <p onClick={goToModal} className='text-sm cursor-pointer text-center'>Language</p>
                            <div className='w-full border-solid border-1 border-[#edf0f0]'></div>
                            <Link to='https://telegra.ph/PRIVACY-POLICY-12-24-89' target='_blank' className='text-sm cursor-pointer text-center'>Privacy Policy</Link>
                        </div>
                    </div>
                )}
            </ModalContent>
        </Modal>
    );
};

export default SettingModal;
