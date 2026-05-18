import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { formatKwacha, formatDate } from '../lib/format';
import EmptyState from './EmptyState';
import { Receipt } from 'lucide-react';

export default function TransactionList({ transactions = [] }) {
  if (!transactions.length) {
    return (
      <EmptyState
        icon={Receipt}
        title="No transactions yet"
        description="Add income or expenses to see them here."
      />
    );
  }

  return (
    <ul className="divide-y divide-slate-100">
      {transactions.map((tx) => {
        const isIncome = tx.type === 'income' || tx.amount > 0 && !tx.category;
        const amount = Math.abs(Number(tx.amount) || 0);
        return (
          <li key={tx._id || tx.id} className="flex items-center gap-3 py-3">
            <div
              className={`rounded-full p-2 ${
                isIncome ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
              }`}
            >
              {isIncome ? (
                <ArrowDownLeft className="h-4 w-4" />
              ) : (
                <ArrowUpRight className="h-4 w-4" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-navy truncate">{tx.description || tx.source || tx.category}</p>
              <p className="text-xs text-slate-500">{formatDate(tx.date || tx.createdAt)}</p>
            </div>
            <p className={`font-semibold ${isIncome ? 'text-green-700' : 'text-red-600'}`}>
              {isIncome ? '+' : '-'}{formatKwacha(amount)}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
