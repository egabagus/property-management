export interface Developer {
    name: string;
    slug?: string;
    email: string;
    phone: string;
    address: string;
    website?: string;
    status?: Status;
    logo_path?: string;
}

export interface Status {
    value: number;
    label: string;
    color: string;
}