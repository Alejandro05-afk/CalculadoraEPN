export type Status = 'APPROVED' | 'RECOVERY' | 'FAILED';
export type RecoveryResult = 'APPROVED' | 'FAILED';

export interface CalculateRequest {
    bim1: number;
    bim2: number;
}

export interface CalculateResponse {
    bim1: number;
    bim2: number;
    total: number;
    status: Status;
    message: string;
}

export interface RecoveryRequest {
    bim1: number;
    bim2: number;
    examScore: number;
}

export interface RecoveryResponse {
    bim1: number;
    bim2: number;
    examScore: number;
    total: number;
    result: RecoveryResult;
    passed: boolean;
    message: string;
}
