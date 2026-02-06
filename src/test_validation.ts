import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000/products';

async function testValidation() {
    console.log('--- STARTING VALIDATION TESTS ---\n');

    // 1. Create Initial Product
    console.log('1. Creating "Computer Screen" (ID: sc1)');
    const res1 = await fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 'sc1', name: 'Computer Screen', price: 200, stock: 5 })
    });
    console.log(`Status: ${res1.status}`);
    console.log(await res1.json());
    console.log('-----------------------------------');

    // 2. Update Price/Stock (Same Name, Same ID) - SHOULD PASS
    console.log('2. Updating "Computer Screen" (ID: sc1) with new Price/Stock');
    const res2 = await fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 'sc1', name: 'Computer Screen', price: 250, stock: 10 })
    });
    console.log(`Status: ${res2.status}`);
    console.log(await res2.json());
    console.log('-----------------------------------');

    // 3. Update Name (Same ID, Different Name) - SHOULD FAIL
    console.log('3. Updating (ID: sc1) with DIFFERENT Name "My Screen" - SHOULD FAIL');
    const res3 = await fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 'sc1', name: 'My Screen', price: 250, stock: 10 })
    });
    console.log(`Status: ${res3.status}`);
    console.log(await res3.json()); // Expect Error
    console.log('-----------------------------------');

    // 4. Create Duplicate Name (Fuzzy Match) (Different ID) - SHOULD FAIL
    console.log('4. Creating "computerscreen" (ID: sc2) - SHOULD FAIL (Fuzzy Match)');
    const res4 = await fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 'sc2', name: 'computerscreen', price: 300, stock: 2 })
    });
    console.log(`Status: ${res4.status}`);
    console.log(await res4.json()); // Expect Error
    console.log('-----------------------------------');

    // 5. Create Duplicate Name (Exact Match) (Different ID) - SHOULD FAIL
    console.log('5. Creating "Computer Screen" (ID: sc3) - SHOULD FAIL (Exact Match)');
    const res5 = await fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 'sc3', name: 'Computer Screen', price: 300, stock: 2 })
    });
    console.log(`Status: ${res5.status}`);
    console.log(await res5.json()); // Expect Error
    console.log('-----------------------------------');
}

testValidation().catch(console.error);
