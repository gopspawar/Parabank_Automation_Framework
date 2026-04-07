import * as XLSX from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

// Default test data
const defaultData = [
  {
    firstName: 'John',
    lastName: 'Doe',
    address: '123 Main St',
    city: 'Anytown',
    state: 'CA',
    zipCode: '12345',
    phone: '555-1234',
    ssn: '123-45-6789',
    username: 'johndoe',
    password: 'password123',
    expectedResult: 'success'
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    address: '456 Oak Ave',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62701',
    phone: '555-5678',
    ssn: '987-65-4321',
    username: 'janesmith',
    password: 'securePass456',
    expectedResult: 'success'
  },
  {
    firstName: 'Bob',
    lastName: 'Johnson',
    address: '789 Pine Rd',
    city: 'Riverside',
    state: 'TX',
    zipCode: '75001',
    phone: '555-9012',
    ssn: '456-78-9012',
    username: 'bobjohnson',
    password: 'testPass789',
    expectedResult: 'success'
  }
];

function createExcelFile() {
  const filePath = path.join(process.cwd(), 'test-data', 'register-test-data.xlsx');

  // Ensure test-data directory exists
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const worksheet = XLSX.utils.json_to_sheet(defaultData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, filePath);

  console.log(`Test data Excel file created at: ${filePath}`);
  console.log('You can now edit this file manually to add/modify test data combinations.');
  console.log('Run tests with: npm test');
}

createExcelFile();