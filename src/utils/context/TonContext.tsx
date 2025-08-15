import { createContext, ReactNode, useState } from 'react';
import { getHttpEndpoint } from '@orbs-network/ton-access';
import { TonClient } from '@ton/ton';
import { CHAIN } from '@tonconnect/ui-react';
import { useAsyncInitialize } from '@/hooks/useAsyncInitialize';
import { useTonConnect } from '@/hooks/useTonConnect';
import { env } from '@/envs';

type TonClientProvider = {
    children: ReactNode;
};

type TonClientContextProviderValue = {
    tonClient: TonClient | undefined;
};

const initialContext = {
    tonClient: undefined
};

export const TonClientContext = createContext<TonClientContextProviderValue>(initialContext);

export const TonClientProvider = ({ children }: TonClientProvider) => {
    const { network } = useTonConnect();
    const [client, setClient] = useState<TonClient>();

    useAsyncInitialize(async () => {
        if (!network) return;

        // const endpoint = await getHttpEndpoint({
        //     network: network === CHAIN.MAINNET ? 'mainnet' : 'testnet'
        // });

        const endpoint = 'https://toncenter.com/api/v2/jsonRPC'

        const tonClient = new TonClient({ endpoint, apiKey: env.tonApiKey });
        setClient(tonClient);
    }, [network]);

    return <TonClientContext.Provider value={{ tonClient: client }}>{children}</TonClientContext.Provider>;
};
