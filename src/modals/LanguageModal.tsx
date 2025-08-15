import { FC, useEffect, useState } from 'react';
import { Modal, ModalContent } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';

import useModal from '@hooks/useModal';
import { MODAL_LANGUAGE } from '../routes';
import "./taskmodal.css";

const LanguageModal: FC = ({ }) => {
    const { i18n } = useTranslation();
    const { activeModal, setActiveModal } = useModal();
    const [selectedLang, setSelectedLang] = useState('en');

    const changeLanguage = (lang: string) => {
        setSelectedLang(lang);
    };

    useEffect(() => {
        const lang = localStorage.getItem('lang');
        if(lang){
            setSelectedLang(lang);
        }
    }, []);

    const confirmLanguage = (onClose: any) => {
        i18n.changeLanguage(selectedLang);
        localStorage.setItem('lang', selectedLang);
        onClose();
    }

    return (
        <Modal isOpen={activeModal === MODAL_LANGUAGE} placement="bottom" onClose={() => setActiveModal(null)}>
            <ModalContent className='modal-close'>
                {(onClose) => (
                    <>
                        <div className='w-full h-full bg-transparent' onClick={onClose} />
                        <div className='relative bg-white rounded-t-2xl py-3'>
                            <div className='flex justify-between items-center'>
                                <button onClick={onClose} className='text-[#969799] px-4 text-sm bg-transparent border-none'>Cancel</button>
                                <p className='font-bold text-base text-[#323233]'>Language</p>
                                <button onClick={() => confirmLanguage(onClose)} className='text-[#1989fa] px-4 text-sm bg-transparent border-none'>Confirm</button>
                            </div>
                            <div className='flex flex-col items-center justify-center py-5 gap-6'>
                                <p onClick={() => changeLanguage('en')} style={{ color: selectedLang === 'en' ? '#323233' : '#9f9f9f' }}>English</p>
                                <p onClick={() => changeLanguage('es')} style={{ color: selectedLang === 'es' ? '#323233' : '#9f9f9f' }}>Spanish</p>
                                <p onClick={() => changeLanguage('pt')} style={{ color: selectedLang === 'pt' ? '#323233' : '#9f9f9f' }}>Portuguese</p>
                                <p onClick={() => changeLanguage('ru')} style={{ color: selectedLang === 'ru' ? '#323233' : '#9f9f9f' }}>Russian</p>
                                <p onClick={() => changeLanguage('zh')} style={{ color: selectedLang === 'zh' ? '#323233' : '#9f9f9f' }}>Chinese</p>
                                <p onClick={() => changeLanguage('ko')} style={{ color: selectedLang === 'ko' ? '#323233' : '#9f9f9f' }}>Korean</p>
                            </div>
                        </div>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default LanguageModal;
