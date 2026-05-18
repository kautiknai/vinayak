import type { PaymentTransaction } from '../types';

function generateTxnId(): string {
  return 'TXN-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
}

export const PaymentService = {
  async processPayment(
    bookingId: string,
    amount: number,
    tip: number,
    method: string
  ): Promise<PaymentTransaction> {
    // Simulate network delay for payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock: 95% success rate
    const isSuccess = Math.random() > 0.05;

    const transaction: PaymentTransaction = {
      id: generateTxnId(),
      bookingId,
      amount,
      tip,
      totalPaid: amount + tip,
      method,
      status: isSuccess ? 'success' : 'failed',
      timestamp: new Date().toISOString(),
    };

    return transaction;
  },

  getPaymentMethodLabel(methodId: string): string {
    const labels: Record<string, string> = {
      upi: 'UPI',
      card: 'Credit/Debit Card',
      apple: 'Apple Pay',
      google: 'Google Pay',
    };
    return labels[methodId] ?? methodId;
  },
};
