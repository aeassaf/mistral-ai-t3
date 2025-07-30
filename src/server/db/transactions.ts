const data = {
  transactionId: ['T1001', 'T1002', 'T1003', 'T1004', 'T1005'],
  customerId: ['C001', 'C002', 'C003', 'C002', 'C001'],
  paymentAmount: [125.50, 89.99, 120.00, 54.30, 210.20],
  paymentDate: ['2021-10-05', '2021-10-06', '2021-10-07', '2021-10-05', '2021-10-08'],
  paymentStatus: ['Paid', 'Unpaid', 'Paid', 'Paid', 'Pending']
};

export const transactions = data.transactionId.map((id, index) => ({
  transactionId: id,
  customerId: data.customerId[index],
  paymentAmount: data.paymentAmount[index],
  paymentDate: data.paymentDate[index],
  paymentStatus: data.paymentStatus[index]
}));