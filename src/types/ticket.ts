export type ITicketItem = {
    id: number;
    flash_id: string;
    ticket_id: string;
    sold_to: number;
    status: string;
    hash: string;
    timestamp: number;
};

export type IFlashTicketItem = {
    flash_id: string;
    title: string;
    descr: string;
    imgs: string;
    winmov: string;
    ticknum: number;
    unsold: number;
    buylimit: number;
    estprice: number;
    type: string;
    draw_param: number;
    flash_color: string;
    winner_num: number;
    winner_prize: string;
    winner_tickets: string;
    paymethod: null;
    startdate: number;
    enddate: number;
    openstatus: 'open' | 'end' | 'close';
    status: string;
    username: string;
    tickets: ITicketItem[];
    sold: number;
    available: number;
};
