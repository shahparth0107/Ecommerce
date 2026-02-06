import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';

async function testCustomerFlow() {
    console.log('--- STARTING CUSTOMER FLOW TESTS ---\n');

    // 1. Register & Login Customer
    const email = `buyer${Date.now()}@test.com`;
    console.log(`1. Registering ${email}...`);
    await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Buyer', email, password: 'pass', contact: Date.now().toString() })
    });
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: 'pass' })
    });
    const { token } = await loginRes.json();
    console.log('Logged In. Token acquired.');
    console.log('-----------------------------------');

    // 2. Add to Cart (Auth)
    console.log('2. Adding to Cart (Auth)...');
    // Using p1 from seed or previous tests (assuming it exists or we should create one)
    // To be safe, let's create a product as admin first
    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@example.com', password: 'admin123' })
    });
    const { token: adminToken } = await adminLoginRes.json();

    const prodId = `prod_${Date.now()}`;
    await fetch(`${BASE_URL}/products`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ id: prodId, name: `Test Item ${Date.now()}`, price: 50, stock: 100 })
    });

    const cartRes = await fetch(`${BASE_URL}/cart/add`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId: prodId, quantity: 2 })
    });
    console.log(`Add Cart Status: ${cartRes.status}`);
    const cart = await cartRes.json();
    if (cartRes.status !== 200) {
        console.error('Add to Cart Failed:', cart);
    } else {
        console.log(`Cart Items: ${cart.items.length}`);
    }
    console.log('-----------------------------------');

    // 3. Place Order (Auth + Payment)
    console.log('3. Placing Order...');
    const orderRes = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    });
    console.log(`Place Order Status: ${orderRes.status}`);
    const order = await orderRes.json();
    const orderId = order.id;
    console.log(`Order Placed: ${orderId}, Status: ${order.status}`);
    console.log('-----------------------------------');

    // 4. Track Order (Get Status)
    console.log('4. Tracking Order...');
    const trackRes = await fetch(`${BASE_URL}/orders/${orderId}`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log(`Track Order Status: ${trackRes.status}`);
    const trackedOrder = await trackRes.json();
    console.log(`Tracked Status: ${trackedOrder.status}`);

    if (trackedOrder.status !== 'PAID') {
        console.error('ERROR: Order status should be PAID');
    } else {
        console.log('SUCCESS: Order is PAID');
    }
    console.log('-----------------------------------');

    // 5. Verify Security (Another user cannot track)
    console.log('5. Security Check: Other user tracking...');
    const otherEmail = `hacker${Date.now()}@test.com`;
    await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Hacker', email: otherEmail, password: 'pass', contact: (Date.now() + 1).toString() })
    });
    const otherLoginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: otherEmail, password: 'pass' })
    });
    const { token: otherToken } = await otherLoginRes.json();

    const failTrackRes = await fetch(`${BASE_URL}/orders/${orderId}`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${otherToken}` }
    });
    console.log(`Hack Track Status: ${failTrackRes.status}`); // Should be 404 (Not Found) or 403
    console.log('-----------------------------------');
}

testCustomerFlow().catch(console.error);
