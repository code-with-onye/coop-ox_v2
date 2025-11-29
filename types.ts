export interface Transaction {
    id: string;
    type: 'DEPOSIT' | 'WITHDRAWAL' | 'LOAN_DISBURSED' | 'EXPENSE';
    amount: number;
    user: string;
    date: string;
    status: 'VERIFIED' | 'PENDING';
}

export interface ServiceItem {
    id: number;
    title: string;
    description: string;
    icon: string;
}

export interface MemberNode {
    id: string;
    x: number;
    y: number;
    size: number;
    type: 'MEMBER' | 'HUB';
}