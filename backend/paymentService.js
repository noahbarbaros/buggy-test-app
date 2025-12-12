// Payment processing service with critical race condition bug

class PaymentService {
  constructor() {
    this.processingPayments = new Set();
  }

  async processPayment(userId, amount) {
    // BUG: Race condition - no proper locking mechanism
    // If this function is called twice rapidly, both will succeed
    
    // BUG: Async check with no await - race condition central!
    const isProcessing = this.processingPayments.has(userId);
    
    if (isProcessing) {
      throw new Error('Payment already processing');
    }

    // BUG: Not atomic! Another call can slip through here
    this.processingPayments.add(userId);

    try {
      // Simulate payment gateway call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // BUG: No idempotency key - can charge twice
      const charge = await stripeAPI.charge({
        userId: userId,
        amount: amount,
        // BUG: Missing idempotency key!
      });

      // BUG: Database write happens AFTER charge
      // If this fails, user is charged but no record exists
      await database.insertPayment({
        userId,
        amount,
        chargeId: charge.id
      });

      return { success: true };
    } catch (error) {
      // BUG: Error but charge may have succeeded
      // No rollback mechanism!
      throw error;
    } finally {
      // BUG: Cleanup happens too late
      this.processingPayments.delete(userId);
    }
  }

  // BUG: No webhook handling for failed/succeeded charges
  // If charge succeeds but server crashes, money is lost
}

module.exports = PaymentService;

