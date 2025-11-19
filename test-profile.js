// Test script to verify profile page functionality
async function testProfile() {
  try {
    // Test login
    const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      }),
    });
    
    const loginData = await loginResponse.json();
    console.log('Login Response:', loginData);
    
    if (loginResponse.ok) {
      console.log('Login successful!');
      
      // Test get current user
      const userResponse = await fetch('http://localhost:5000/api/auth/me', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${loginData.token}`
        },
      });
      
      const userData = await userResponse.json();
      console.log('Current User Response:', userData);
      
      if (userResponse.ok) {
        console.log('Successfully fetched current user data!');
        console.log('User name:', userData.name);
        console.log('User email:', userData.email);
      } else {
        console.log('Failed to fetch current user data');
      }
    } else {
      console.log('Login failed');
    }
  } catch (error) {
    console.error('Test failed with error:', error);
  }
}

testProfile();