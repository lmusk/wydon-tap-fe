import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Cell from '@components/Cell/Cell';
import CellContainer from '@components/CellContainer/CellContainer';
import EmojiRectangle from '@components/EmojiRectangle/EmojiRectangle';
import Img from '@components/Img/Img';
import Panel from '@components/Panel/Panel';
import Placeholder from '@components/Placeholder/Placeholder';
import Spacing from '@components/Spacing/Spacing';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import { fetchData } from '@utils/api';
import FriendsListSkeleton from './components/FriendsListSkeleton/FriendsListSkeleton';
import InviteFriend from './components/InviteFriend/InviteFriend';
import InviteInfo from './components/InviteInfo/InviteInfo';
import { Skeleton } from '@nextui-org/react';
import { env } from '@/envs';
import tg from '@/telegram';

const Friends: FC = ({ }) => {
    const [numFriends, setNumFriends] = useState<number>(0);
    const [inviteLink, setInviteLink] = useState<string>('');
    const [friendsList, setFriendsList] = useState<any | [] | null>(null);
    const [loading, setLoading] = useState(false);

    const { t } = useTranslation();

    useEffect(() => {
        fetchFriends().then();
        getInviteLink();
    }, []);

    const fetchFriends = async () => {
        setLoading(true);

        const response = await fetchData('/friends/get', { isNew: true });
        if (response.error) {
            return;
        }

        setNumFriends(response.result.numFriends);
        setFriendsList(response.result.friends);
        setLoading(false);
    };

    const getInviteLink = async () => {
        try {
            let link = `${env.tgBotUrl}?start=r_${tg.initDataUnsafe?.user?.id}`;
            const response = await fetchData('/friends/get-referral');
            if (response.error || !response.result) {
                setInviteLink(link);
                return;
            }
            const referralCode = response.result.referralCode;
            if (referralCode !== null && referralCode !== 'null') {
                link = `${env.tgBotUrl}?start=u_${referralCode}`
            }
            setInviteLink(link);
        } catch (error: any) {
            console.log("Getting Invite Link Error:", error.message)
        }
    }

    return (
        <Panel>
            <TelegramBackButton />

            <Placeholder title={`${numFriends} ${t('friendsTitle')}`} />
            <Spacing size={32} />

            {loading ? (
                <Skeleton className="w-full h-[250px] rounded-xl" />
            ) : (
                <>
                    <InviteInfo />
                </>
            )}
            <Spacing size={24} />

            <CellContainer>
                <div className="flex flex-col justify-center items-start gap-[16px]">
                    {loading && <FriendsListSkeleton />}

                    {!loading && friendsList !== null && friendsList.length > 0 && (
                        <>
                            {friendsList.map((item: any, index: number) => {
                                if (item)
                                    return (
                                        <div key={index} className="flex flex-row items-center gap-[16px]">
                                            <img
                                                src="/images/emoji/users.png"
                                                alt=""
                                                className="w-[48px] h-[48px] rounded-[16px]"
                                            />
                                            <div className="text-[18px] text-[#252626] font-[600] leading-[21.94px]">
                                                {item.username}
                                            </div>
                                        </div>
                                    );
                                else return null;
                            })}

                            {friendsList.length < numFriends && (
                                <Cell
                                    key={-1}
                                    before={
                                        <EmojiRectangle>
                                            <Img src="/images/emoji/users.png" />
                                        </EmojiRectangle>
                                    }
                                    title={t('friendsCount') + (numFriends - friendsList.friends.length)}
                                />
                            )}
                        </>
                    )}

                    {!loading && numFriends !== null && numFriends < 1 && (
                        <div style={{ textAlign: 'center' }}>
                            <Img
                                style={{
                                    width: 80,
                                    height: 80,
                                    margin: '0 auto',
                                    marginBottom: 8
                                }}
                                src="/images/emoji/users_1.png"
                            />
                            <p className="text-14-medium text-gray">{t('friendsYourFriendsListEmpty')}</p>
                        </div>
                    )}
                </div>
            </CellContainer>

            <Spacing size={80} />
            {loading ? <Skeleton className='w-full h-12 rounded-xl' /> : <InviteFriend inviteLink={inviteLink} />}
            {/* {loading ? <Skeleton className='w-full h-12 rounded-xl' /> : <InviteFriend />} */}
        </Panel>
    );
};

export default Friends;
