import fetch from 'node-fetch';

async function testPost() {
  try {
    const response = await fetch('http://localhost:3002/api/testimonials', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        position: 'Developer',
        company: 'Test Corp',
        rating: 5,
        content: 'This is a test testimonial'
      }),
    });

    const data = await response.json();
    console.log('POST response:', data);
  } catch (error) {
    console.error('POST error:', error);
  }
}

testPost();