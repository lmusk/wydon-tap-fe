import { FC } from "react";
import { useTranslation } from "react-i18next";

import PageWrapper from "@/layout/PageWrapper";
import LangChangeButton from "@/components/LangChangeButton";
import Logo from '@/assets/logo/logo.svg';
// store
import { useAppSelector } from "@/store/hooks";
import { getScreenMode } from "@/store/app.selectors";
// components
import GameNavigation from "./components/GameNavigation";
import LevelIndicator from "./components/LevelIndicator";
import Tap from "./components/Tap";
import TapIndicator from "./components/TapIndicator";

const TabGame: FC = () => {
    const screenMode = useAppSelector(getScreenMode);
    const { t } = useTranslation();
    return (
        <PageWrapper>
            <div className={`flex flex-col items-center justify-start w-full h-full`}>
                <div className="flex flex-col items-center relative w-full">
                    <Logo className="w-[190px]" />
                    <p className="text-sm font-normal text-black">{t('tapUpYourLife')}</p>
                </div>
                <LevelIndicator className="mt-4" />
                <Tap screenMode={screenMode} />
                <GameNavigation />
                <TapIndicator className="mt-4" />
            </div>
        </PageWrapper>
    )
}

export default TabGame;