// Generate valid JWT token untuk testing
import jwt from 'jsonwebtoken';
import 'dotenv/config';

const JWT_SECRET = process.env.JWT_SECRET || 'trustoria-secret-key-123';

console.log('JWT secret configured:', Boolean(JWT_SECRET));

const token = jwt.sign(
  { uid: 'test-user', email: 'admin@trustoria.com' }, 
  JWT_SECRET, 
  { expiresIn: '1h' }
);

console.log('Valid JWT Token:');
console.log(token);

// Test the token immediately
try {
  const decoded = jwt.verify(token, JWT_SECRET);
  console.log('Token verification successful:', decoded);
} catch (err) {
  console.log('Token verification failed:', err.message);
}

console.log('\nTest command:');
console.log(`Invoke-RestMethod -Uri "http://localhost:3000/api/page-content" -Method POST -Headers @{"Content-Type"="application/json"; "Authorization"="Bearer ${token}"} -Body '{"hero":{"title":"Test Page Content"}}'`);
