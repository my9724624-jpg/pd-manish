import fetch from 'node-fetch';

async function testChangePassword() {
  try {
    const response = await fetch('http://localhost:3002/admin/api/auth/change-password', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        currentPassword: 'test123',
        newPassword: 'newpass123'
      })
    });
    
    const data = await response.json();
    console.log('Status:', response.status);
    console.log('Response:', data);
  } catch (error) {
    console.error('Error:', error);
  }
}

testChangePassword();