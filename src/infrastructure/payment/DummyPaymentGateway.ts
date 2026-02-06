import { IPaymentGateway } from '../../application/ports/IPaymentGateway';

export class DummyPaymentGateway implements IPaymentGateway {
    async processPayment(amount: number): Promise<boolean> {
        console.log(`Processing payment of $${amount}...`);
        return true; // Always succeeds for demo
    }
}
