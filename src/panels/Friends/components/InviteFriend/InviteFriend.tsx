import { FC, useState } from 'react';
import { Button } from '@nextui-org/react';
// import copy from 'copy-text-to-clipboard';
import { useTranslation } from 'react-i18next';

import BottomLayout from '@components/BottomLayout/BottomLayout';
import Div from '@components/Div/Div';
import Spacing from '@components/Spacing/Spacing';
import { copyText } from '@/utils/utils';
import { env } from '@/envs';
import tg from '@/telegram';

const link = `${env.tgBotUrl}?start=r_${tg.initDataUnsafe?.user?.id}`;

interface InviteFriendProps {
    inviteLink: string
}

const InviteFriend: FC<InviteFriendProps> = ({ inviteLink }) => {
// const InviteFriend: FC<InviteFriendProps> = ({ }) => {
    const { t } = useTranslation();
    const [buttonText, setButtonText] = useState(t('friendsInviteButton'));
    const [buttonColor, setButtonColor] = useState<'success' | 'primary'>('primary');

    const copyLink = async () => {
        // copyText(link)
        copyText(inviteLink)

        setButtonText(t('friendsInviteButton1'));
        setButtonColor('success');

        setTimeout(() => {
            setButtonText(t('friendsInviteButton'));
            setButtonColor('primary');
        }, 5000);
    };

    // получить ссылку

    return (
        <BottomLayout>
            <Div>
                <Button size="lg" color={buttonColor} onClick={copyLink} fullWidth>
                    {buttonText}
                </Button>
            </Div>
            <Spacing />
        </BottomLayout>
    );
};

export default InviteFriend;
