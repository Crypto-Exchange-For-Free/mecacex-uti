import { ModalType } from 'components/NewModal';
import { LanguageCode } from 'modules/public/i18n';

export interface ISocialMeta {
    website_url: string;
    whitepaper_url: string;
}

export enum IStatus {
    Upcoming = 'upcoming',
    Active = 'active',
    Completed = 'completed',
}

export enum IStatusHistory {
    Completed= 'completed',
    Pending = 'pending',
    Failed = 'failed',
}

export interface IPaymentMethod {
    methodId: string;
    projectId: string;
    paymentToken: string;
    paymentIcon: string;
    maxAmount: number;
    minAmount: number;
    createdAt: string;
    updatedAt: string;
}

export interface CoinBonus {
    bonusId: number;
    bonusPercentage?: number;
    createdAt: string;
    fixedBonus?: number;
    maxAmount: number;
    minAmount: number;
    projectId: number;
    updatedAt: string;
}

export interface IProjectStatistics {
    totalParticipants: number;
    totalTokensSold: number;
    remainingTokens: number;
}

export interface IProject {
    projectId: string;
    projectName: string;
    tokenId: string;
    tokenIcon: string;
    description: string;
    startTime: number | string | null;
    endTime: number | string | null;
    totalSupply: number | string;
    pricePerToken: number | string;
    socialMetaJson: ISocialMeta | null;
    minBuy?: number;
    maxBuy?: number;
    status: IStatus;
    createdAt: string;
    updatedAt: string;
    coinBonuses: CoinBonus[];
    paymentMethods?: IPaymentMethod[];
    projectStatistics?: IProjectStatistics;
}

export enum BonusType {
    Percentage = 'percentage',
    Fixed = 'fixed',
}

export interface IEstimateBonus {
    projectId: string;
    paymentMethod: string;
    calculatedTokens: number;
    totalBonus: number;
    totalReceived: number;
}

export interface IFormBonus {
    projectId: string;
    paymentMethodId: string;
    amount: number | null;
}

export interface ILaunchpadSummary {
    projectCount: number;
    participants: number;
}

export interface ILaunchpad {
    summary: ILaunchpadSummary;
    coming: IProject[];
    completed: IProject[];
    inProgress: IProject[];
}

export interface LaunchpadDetailFetchPayload {
    projectId: string;
    language?: LanguageCode ;
}

export interface LaunchpadEstimateBonusFetchPayload {
    projectId: string;
    paymentMethodId: string;
    amount: number;
}

export interface LaunchpadPaymentFetchPayload {
    projectId: string;
    paymentMethodId: string;
    paymentAmount: number;
}

export interface IPayment {
    transactionId: string;
    purchased: {
        amount: number;
        currency: string;
        iconUrl: string;
    };
    reward: {
        amount: number;
        bonus: {
            amount: number;
            detail: Record<string, unknown>;
        };
        total: number;
        currency: string;
        iconUrl: string;
    };
}

export interface IHistory {
    transactionId: string;
    memberId: string;
    userId: string;
    projectId: string;
    paymentDetails: IPaymentMethod;
    bonusDetails: CoinBonus;
    amount: number;
    bonusReceived: number;
    totalTokensReceived: number;
    purchaseAmount: number;
    status: string;
    error: string | null;
    isBot: number;
    transactionTime: string;
}

export interface LaunchpadHistoryFetchPayload {
    id?: string;
    language?: LanguageCode;
}

export enum PaymentProcessFactory {
    Error = 'error',
    Confirm = 'confirm',
    Completed = 'completed',
}

export interface LaunchpadModalState {
    hiden: boolean;
    view: PaymentProcessFactory;
    type: ModalType;
}
