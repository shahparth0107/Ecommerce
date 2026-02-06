import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';

async function runTests() {
    console.log('Starting API Tests...\n');

    // --- PRODUCT TESTS ---
    console.log('--- PRODUCT TESTS ---');

    // 1. Create Product
    console.log('1. Creating Product...');
    const productRes = await fetch(`${BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            id: 'p1',
            name: 'Gaming Laptop',
            price: 1500,
            stock: 10
        })
    });
    const product = await productRes.json();
    console.log('Created Product:', product);

    // 2. List Products
    console.log('\n2. Listing Products...');
    const listRes = await fetch(`${BASE_URL}/products`);
    const products = await listRes.json();
    console.log('Products:', products);

    // 3. Get Single Product [NEW]
    console.log('\n3. Getting Single Product...');
    const singleProductRes = await fetch(`${BASE_URL}/products/p1`);
    const singleProduct = await singleProductRes.json();
    console.log('Single Product:', singleProduct);


    // --- CART TESTS ---
    console.log('\n--- CART TESTS ---');

    // 4. Add to Cart
    console.log('4. Adding to Cart...');
    const cartRes = await fetch(`${BASE_URL}/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId: 'user1',
            productId: 'p1',
            quantity: 2
        })
    });
    const cart = await cartRes.json();
    console.log('Cart:', JSON.stringify(cart, null, 2));

    // 5. Remove from Cart [NEW]
    console.log('\n5. Removing 1 item from Cart...');
    const removeRes = await fetch(`${BASE_URL}/cart/remove`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId: 'user1',
            productId: 'p1' // Removes item completely or logic depends on implementation. 
            // Checking implementation: RemoveFromCart removes the *entire* item line, not just decrements.
        })
    });
    const afterRemove = await removeRes.json();
    console.log('Cart after remove:', JSON.stringify(afterRemove, null, 2));

    // Re-add for next tests
    console.log('\n(Re-adding item for further tests...)');
    await fetch(`${BASE_URL}/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'user1', productId: 'p1', quantity: 1 })
    });

    // 6. Get Cart [NEW check]
    console.log('6. Getting Cart...');
    const getCartRes = await fetch(`${BASE_URL}/cart/user1`);
    const getCart = await getCartRes.json();
    console.log('Current Cart:', JSON.stringify(getCart, null, 2));

    // 7. Clear Cart [NEW]
    console.log('\n7. Clearing Cart (Testing Endpoint)...');
    await fetch(`${BASE_URL}/cart/user1`, { method: 'DELETE' });
    const clearedCartRes = await fetch(`${BASE_URL}/cart/user1`);
    const clearedCart = await clearedCartRes.json();
    console.log('Cart after clear:', JSON.stringify(clearedCart, null, 2));

    // Re-add for Order test
    console.log('\n(Re-adding item for Order test...)');
    await fetch(`${BASE_URL}/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'user1', productId: 'p1', quantity: 1 })
    });


    // --- ORDER TESTS ---
    console.log('\n--- ORDER TESTS ---');

    // 8. Place Order
    console.log('8. Placing Order...');
    const orderRes = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId: 'user1'
        })
    });
    const order = await orderRes.json();
    const orderId = order.id;
    console.log('Order Placed:', JSON.stringify(order, null, 2));

    // 9. Get Single Order [NEW]
    console.log('\n9. Getting Single Order...');
    const singleOrderRes = await fetch(`${BASE_URL}/orders/${orderId}`);
    const singleOrder = await singleOrderRes.json();
    console.log('Single Order:', JSON.stringify(singleOrder, null, 2));

    // 10. List Orders
    console.log('\n10. Listing Orders...');
    const ordersRes = await fetch(`${BASE_URL}/orders`);
    const orders = await ordersRes.json();
    console.log(`Total Orders: ${orders.length}`);
}

runTests().catch(console.error);
