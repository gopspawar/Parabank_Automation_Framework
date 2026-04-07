import * as XLSX from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

// Default login test data with various combinations
const defaultLoginData = [
  {
    username: 'john',
    password: 'demo',
    expectedResult: 'success',
    testDescription: 'Valid login with existing user'
  },
  {
    username: 'invaliduser',
    password: 'wrongpass',
    expectedResult: 'failure',
    testDescription: 'Invalid username and password'
  },
  {
    username: 'john',
    password: 'wrongpass',
    expectedResult: 'failure',
    testDescription: 'Valid username, wrong password'
  },
  {
    username: 'emptyuser',
    password: 'demo',
    expectedResult: 'failure',
    testDescription: 'Empty username test'
  },
  {
    username: 'john',
    password: 'emptypass',
    expectedResult: 'failure',
    testDescription: 'Empty password test'
  },
  {
    username: 'admin',
    password: 'admin',
    expectedResult: 'failure',
    testDescription: 'Non-existent user'
  },
  {
    username: 'testuser123',
    password: 'testpass456',
    expectedResult: 'failure',
    testDescription: 'Random non-existent credentials'
  }
];

function createLoginExcelFile() {
  const filePath = path.join(process.cwd(), 'test-data', 'login-test-data.xlsx');

  // Ensure test-data directory exists
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const worksheet = XLSX.utils.json_to_sheet(defaultLoginData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, filePath);

  console.log(`Login test data Excel file created at: ${filePath}`);
  console.log('You can now edit this file manually to add/modify login test combinations.');
  console.log('Run login tests with: npx playwright test tests/login.spec.ts');
}

createLoginExcelFile();