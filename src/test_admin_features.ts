import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';

async function testAdminFeatures() {
    console.log('--- STARTING ADMIN FEATURE TESTS ---\n');

    // 1. Login as Super Admin (from previous seed)
    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@example.com', password: 'admin123' })
    });
    const { token: adminToken } = await adminLoginRes.json();
    console.log('Admin Logged In. Token acquired.');

    // 2. Register/Login as Customer
    // (Assuming customer exists from previous test, or register new one to be safe)
    const custEmail = `cust${Date.now()}@test.com`;
    await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Cust', email: custEmail, password: 'pass', contact: Date.now().toString() })
    });
    const custLoginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: custEmail, password: 'pass' })
    });
    const { token: custToken } = await custLoginRes.json();
    console.log('Customer Logged In. Token acquired.');
    console.log('-----------------------------------');

    // 3. Create Product (Secure)
    console.log('3. Create Product (Admin) - SHOULD PASS');
    const createRes = await fetch(`${BASE_URL}/products`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ id: 'del_test', name: 'To Be Deleted', price: 100, stock: 10 })
    });
    console.log(`Status: ${createRes.status}`); // 201

    console.log('3b. Create Product (Customer) - SHOULD FAIL');
    const createFailRes = await fetch(`${BASE_URL}/products`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${custToken}`
        },
        body: JSON.stringify({ id: 'bad_prod', name: 'Hacker Prod', price: 1, stock: 1 })
    });
    console.log(`Status: ${createFailRes.status}`); // 403
    console.log('-----------------------------------');

    // 4. Delete Product (Secure)
    console.log('4. Delete Product (Customer) - SHOULD FAIL');
    const delFailRes = await fetch(`${BASE_URL}/products/del_test`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${custToken}` }
    });
    console.log(`Status: ${delFailRes.status}`); // 403

    console.log('4b. Delete Product (Admin) - SHOULD PASS');
    const delRes = await fetch(`${BASE_URL}/products/del_test`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    console.log(`Status: ${delRes.status}`); // 204
    console.log('-----------------------------------');

    // 5. Admin Dashboard (Users)
    console.log('5. List Users (Admin) - SHOULD PASS');
    const usersRes = await fetch(`${BASE_URL}/admin/users`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    console.log(`Status: ${usersRes.status}`);
    const users = await usersRes.json();
    console.log(`Users Found: ${users.length}`);

    console.log('5b. List Users (Customer) - SHOULD FAIL');
    const usersFailRes = await fetch(`${BASE_URL}/admin/users`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${custToken}` }
    });
    console.log(`Status: ${usersFailRes.status}`); // 403
    console.log('-----------------------------------');

    // 6. Admin Dashboard (Orders)
    console.log('6. List Orders (Admin) - SHOULD PASS');
    const ordersRes = await fetch(`${BASE_URL}/admin/orders`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    console.log(`Status: ${ordersRes.status}`);
    const orders = await ordersRes.json();
    console.log(`Orders Found: ${Array.isArray(orders) ? orders.length : orders}`);
    console.log('-----------------------------------');
}

testAdminFeatures().catch(console.error);
