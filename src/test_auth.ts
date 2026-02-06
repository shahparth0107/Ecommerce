import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';

async function testAuth() {
    console.log('--- STARTING AUTH TESTS ---\n');

    // 1. Register Customer
    console.log('1. Registering Customer...');
    const regRes = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: 'John Doe',
            email: 'john@example.com',
            password: 'password123',
            contact: '9876543210'
        })
    });
    console.log(`Status: ${regRes.status}`);
    console.log(await regRes.json());
    console.log('-----------------------------------');

    // 2. Login Customer
    console.log('2. Logging in Customer...');
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: 'john@example.com',
            password: 'password123'
        })
    });
    const loginData = await loginRes.json();
    console.log(`Status: ${loginRes.status}`);
    console.log('Token received:', !!loginData.token);
    console.log('Role:', loginData.role);
    const customerToken = loginData.token;
    console.log('-----------------------------------');

    // 3. Login Super Admin (Assumes Seed ran)
    console.log('3. Logging in Super Admin...');
    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: 'admin@example.com',
            password: 'admin123'
        })
    });
    const adminData = await adminLoginRes.json();
    console.log(`Status: ${adminLoginRes.status}`);
    console.log('Role:', adminData.role);
    const adminToken = adminData.token;
    console.log('-----------------------------------');

    // 4. Create Helper Admin (as Super Admin)
    console.log('4. Creating Helper Admin (as Super Admin)...');
    const createAdminRes = await fetch(`${BASE_URL}/admin/create`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
            name: 'Helper Admin',
            email: 'helper@admin.com',
            password: 'helperpass',
            contact: '1122334455'
        })
    });
    console.log(`Status: ${createAdminRes.status}`);
    console.log(await createAdminRes.json());
    console.log('-----------------------------------');

    // 5. Try Create Admin (as Customer) - SHOULD FAIL
    console.log('5. Creating Admin (as Customer) - SHOULD FAIL...');
    const failRes = await fetch(`${BASE_URL}/admin/create`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${customerToken}`
        },
        body: JSON.stringify({
            name: 'Hacker',
            email: 'hacker@admin.com',
            password: 'hack',
            contact: '6666666666'
        })
    });
    console.log(`Status: ${failRes.status}`); // Expect 403
    console.log(await failRes.json());
    console.log('-----------------------------------');
}

testAuth().catch(console.error);
