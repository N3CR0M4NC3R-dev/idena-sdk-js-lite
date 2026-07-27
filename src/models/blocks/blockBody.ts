import { fromBinary, toBinary } from '@bufbuild/protobuf';
import { hexToUint8Array } from '../../utils';
import { Transaction } from '../transactions/transaction';
import {
  ProtoBlockBodySchema,
  ProtoTransactionSchema,
} from '../proto/models_pb';

export class BlockBody {
  private _transactions: Transaction[] = [];

  constructor(
    init?: Partial<{
      transactions: Transaction[];
    }>,
  ) {
    this.transactions = init?.transactions ?? [];
  }

  public set transactions(transactions: Transaction[]) {
    this._transactions = transactions;
  }

  public get transactions() {
    return this._transactions;
  }

  static fromHex(hex: string): BlockBody {
    return new BlockBody().fromHex(hex);
  }

  static fromBytes(bytes: Uint8Array): BlockBody {
    return new BlockBody().fromBytes(bytes);
  }

  public fromHex(hex: string): BlockBody {
    return this.fromBytes(hexToUint8Array(hex));
  }

  public fromBytes(bytes: Uint8Array): BlockBody {
    const protoBlockBody = fromBinary(ProtoBlockBodySchema, bytes);
    const protoBlockBodyTransactions = protoBlockBody.transactions;
    const transactions = [];

    if (protoBlockBodyTransactions) {
      for (let index = 0; index < protoBlockBodyTransactions.length; index++) {
        const protoTx = protoBlockBodyTransactions[index]!;
        const protoTxBytes = toBinary(ProtoTransactionSchema, protoTx);
        const transaction = Transaction.fromBytes(protoTxBytes);
        transactions.push(transaction);
      }
    }

    this.transactions = transactions;

    return this;
  }
}
