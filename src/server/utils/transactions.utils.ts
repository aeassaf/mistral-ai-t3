import { type transactions as TTransactions } from "~/server/db/transactions";

export function retrievePaymentStatus(
  transactions: typeof TTransactions,
  transactionId: string,
) {
  const transaction = transactions.find(
    (t) => t.transactionId === transactionId,
  );
  if (transaction) {
    return JSON.stringify({ status: transaction.paymentStatus });
  }
  return JSON.stringify({ error: "transaction id not found." });
}

export function retrievePaymentDate(
  transactions: typeof TTransactions,
  transactionId: string,
) {
  const transaction = transactions.find(
    (t) => t.transactionId === transactionId,
  );
  if (transaction) {
    return JSON.stringify({ date: transaction.paymentDate });
  }
  return JSON.stringify({ error: "transaction id not found." });
}
