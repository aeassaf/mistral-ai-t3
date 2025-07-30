import {
  retrievePaymentDate,
  retrievePaymentStatus,
} from "~/server/utils/transactions.utils";
import { transactions } from "~/server/db/transactions";
import type { Tool } from "@mistralai/mistralai/models/components";

export const namesToFunctions = {
  retrievePaymentStatus: (transactionId: string) =>
    retrievePaymentStatus(transactions, transactionId),
  retrievePaymentDate: (transactionId: string) =>
    retrievePaymentDate(transactions, transactionId),
};

export const tools: Tool[] = [
  {
    type: "function",
    function: {
      name: "retrievePaymentStatus",
      description: "Get payment status of a transaction",
      parameters: {
        type: "object",
        properties: {
          transactionId: {
            type: "string",
            description: "The transaction id.",
          },
        },
        required: ["transactionId"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "retrievePaymentDate",
      description: "Get payment date of a transaction",
      parameters: {
        type: "object",
        properties: {
          transactionId: {
            type: "string",
            description: "The transaction id.",
          },
        },
        required: ["transactionId"],
      },
    },
  },
];
