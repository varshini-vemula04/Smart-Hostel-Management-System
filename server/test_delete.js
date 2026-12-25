const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const testDelete = async () => {
  try {
    console.log('Connecting to DB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected.');
    
    // 1. Create admin user
    const adminEmail = `admin_${Date.now()}@test.com`;
    console.log('Registering admin:', adminEmail);
    const adminRes = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Admin',
        email: adminEmail,
        password: 'password123',
        role: 'Admin'
      })
    });
    const adminData = await adminRes.json();
    const adminToken = adminData.token;
    console.log('Admin registered. Token:', adminToken.substring(0, 20) + '...');

    // 2. Create dummy user to delete
    const dummyEmail = `dummy_${Date.now()}@test.com`;
    const dummyRes = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Dummy User',
        email: dummyEmail,
        password: 'password123',
        role: 'Maintenance'
      })
    });
    const dummyData = await dummyRes.json();
    const dummyId = dummyData._id;
    console.log('Dummy user created with ID:', dummyId);

    // 3. Attempt to delete
    console.log('Attempting delete...');
    const delRes = await fetch(`http://localhost:5000/api/users/${dummyId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const delData = await delRes.json();
    if (!delRes.ok) throw new Error(`API Error: ${delRes.status} ${JSON.stringify(delData)}`);
    console.log('Delete successful!', delData);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

testDelete();
