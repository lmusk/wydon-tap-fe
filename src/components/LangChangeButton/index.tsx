import Img from '@/components/Img/Img';
import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const Langs = [
    {
        name: 'en',
        icon: '/images/flags/en1.png'
    },
    {
        name: 'es',
        icon: '/images/flags/es1.png'
    },
    {
        name: 'pt',
        icon: '/images/flags/pt1.png'
    },
    {
        name: 'zh',
        icon: '/images/flags/zh1.png'
    },
    {
        name: 'ru',
        icon: '/images/flags/ru1.png'
    }
];

const LangChangeButton: FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLang, setSelectedLang] = useState(Langs[0]);

    const { i18n } = useTranslation();

    useEffect(() => {
        const lang = localStorage.getItem('lang');
        const langItem = Langs.filter((_item) => _item.name === lang);
        if (lang && langItem && langItem[0]) {
            setSelectedLang(langItem[0]);
        }
    }, []);

    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
        localStorage.setItem('lang', lang);
    };

    return (
        <div
            className={`absolute top-3 left-1 h-[40px] p-1 bg-white rounded-full cursor-pointer flex flex-row items-center justify-center gap-1`}
            // className={`fixed top-5 left-5 h-[40px] p-1 bg-white rounded-full cursor-pointer flex flex-row items-center justify-center gap-1`}
            onClick={() => {
                setIsOpen(!isOpen);
            }}
        >
            {selectedLang.icon && <Img src={selectedLang.icon} className="w-auto h-full" />}
            {isOpen &&
                Langs.filter((lang) => lang.name !== selectedLang.name).map((lang, index) => (
                    <Img
                        key={index}
                        src={lang.icon}
                        className="object-contain w-auto h-full"
                        onClick={() => {
                            changeLanguage(lang.name);
                            setSelectedLang(lang);
                            setIsOpen(false);
                        }}
                    />
                ))}
        </div>
    );
};

export default LangChangeButton;
