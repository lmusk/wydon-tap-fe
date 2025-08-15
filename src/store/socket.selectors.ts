import { RootState } from './store';

const getNewTicketState = (s: RootState) => s.socket.createTicketState;
const getEndTicketState = (s: RootState) => s.socket.endTicketState;
const getTaskHasBadge = (s: RootState) => s.socket.taskHasBadge;

export { getNewTicketState, getEndTicketState, getTaskHasBadge };
