import { Transaction } from '../transactions/transaction';
export declare class BlockBody {
    private _transactions;
    constructor(init?: Partial<{
        transactions: Transaction[];
    }>);
    set transactions(transactions: Transaction[]);
    get transactions(): Transaction[];
    static fromHex(hex: string): BlockBody;
    static fromBytes(bytes: Uint8Array): BlockBody;
    fromHex(hex: string): BlockBody;
    fromBytes(bytes: Uint8Array): BlockBody;
}
//# sourceMappingURL=blockBody.d.ts.map