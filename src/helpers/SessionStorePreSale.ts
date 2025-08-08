class SessionStorePreSale {
    private static readonly transactionKey = 'preSaleTransaction';

    private constructor() {}

    public static getTransactionIds(): string[] {
        const existingTransactions = sessionStorage.getItem(this.transactionKey);
        return existingTransactions ? JSON.parse(existingTransactions) : [];
    }

    public static addTransactionId(transactionId: string): void {
        const transactionIds = this.getTransactionIds();
        transactionIds.push(transactionId);
        sessionStorage.setItem(this.transactionKey, JSON.stringify(transactionIds));
    }
}

export default SessionStorePreSale;
