export type ITask = {
    title: string;
    image: string;
    completion_status: boolean;
    category: string;
    id: number;
    redirect_link: string;
    reward_type: string;
    reward_value: string;
    created_at: number;
    start_date: number
    end_date: number;
    task_id: string;
    task_status:string;
}