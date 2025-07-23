export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    created_at: string;
    update_at: string;
    deleted_at?: string;
}