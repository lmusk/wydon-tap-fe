// import { FC, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { CustomRadio } from './CustomRadioGroup';
// import { fetchData } from '@/utils/api';
// import { IFlashItem } from '@/types/flash';
// import { RadioGroup } from '@nextui-org/react';
// import { ROUTE_CHECKOUT_FAILED, ROUTE_CHECKOUT_SUCCESS } from '@/routes';
// import { useToast } from '@/utils/context/ToastrContext';
// import Button from '@/components/Button';
// import Section from '@/components/Section';
// import { SendTransactionRequest } from '@tonconnect/sdk';
// import { useTonConnectUI } from '@tonconnect/ui-react';
// import { env } from '@/envs';
// import { Cell } from '@ton/core';

// export const sendTon = async () => {
//     const transaction: SendTransactionRequest = {
//         validUntil: Date.now() + 5 * 60 * 1000, // 5 minutes
//         messages: [
//             {
//                 address: env.adminWallet, // message destination in user-friendly format
//                 amount: '20000000' // Toncoin in nanotons
//             }
//         ]
//     };
//     const tx = await tonConnectUI.sendTransaction(transaction);
//     const cell = Cell.fromBase64(tx.boc);
//     const hashHex = cell.hash().toString('hex');
// }
