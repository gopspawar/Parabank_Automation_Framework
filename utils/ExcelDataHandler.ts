import * as XLSX from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

export interface RegisterTestData {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username?: string; // Optional - if not provided, will be auto-generated
  password: string;
  expectedResult?: string;
}

export interface LoginTestData {
  username: string;
  password: string;
  expectedResult: string; // 'success' or 'failure'
  testDescription?: string;
}

export class ExcelDataHandler {
  private filePath: string;

  constructor(fileName: string = 'register-test-data.xlsx') {
    this.filePath = path.join(process.cwd(), 'test-data', fileName);
  }

  /**
   * Read test data from Excel file
   */
  readTestData(sheetName: string = 'Sheet1'): RegisterTestData[] {
    try {
      if (!fs.existsSync(this.filePath)) {
        console.log(`Excel file not found at ${this.filePath}. Using default data...`);
        return this.getDefaultData();
      }

      const workbook = XLSX.readFile(this.filePath);
      const worksheet = workbook.Sheets[sheetName];

      if (!worksheet) {
        throw new Error(`Sheet "${sheetName}" not found in Excel file`);
      }

      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
      const headers = jsonData[0] as string[];
      const rows = jsonData.slice(1) as any[][];

      return rows.map(row => {
        const data: any = {};
        headers.forEach((header, index) => {
          data[header] = row[index] || '';
        });
        return data as RegisterTestData;
      }).filter(data => data.firstName && data.lastName); // Filter out empty rows

    } catch (error) {
      console.error('Error reading Excel file:', error);
      return this.getDefaultData();
    }
  }

  /**
   * Read login test data from Excel file
   */
  readLoginTestData(fileName: string = 'login-test-data.xlsx', sheetName: string = 'Sheet1'): LoginTestData[] {
    const loginFilePath = path.join(process.cwd(), 'test-data', fileName);

    try {
      if (!fs.existsSync(loginFilePath)) {
        console.log(`Login Excel file not found at ${loginFilePath}. Using default data...`);
        return this.getDefaultLoginData();
      }

      const workbook = XLSX.readFile(loginFilePath);
      const worksheet = workbook.Sheets[sheetName];

      if (!worksheet) {
        throw new Error(`Sheet "${sheetName}" not found in Excel file`);
      }

      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
      const headers = jsonData[0] as string[];
      const rows = jsonData.slice(1) as any[][];

      return rows.map(row => {
        const data: any = {};
        headers.forEach((header, index) => {
          data[header] = row[index] || '';
        });
        return data as LoginTestData;
      }).filter(data => data.username && data.password); // Filter out empty rows

    } catch (error) {
      console.error('Error reading login Excel file:', error);
      return this.getDefaultLoginData();
    }
  }

  /**
   * Create default test data Excel file
   */
  createDefaultData(): void {
    const defaultData = this.getDefaultData();
    this.writeTestData(defaultData);
  }

  /**
   * Write test data to Excel file
   */
  writeTestData(data: RegisterTestData[], sheetName: string = 'Sheet1'): void {
    try {
      // Ensure test-data directory exists
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
      XLSX.writeFile(workbook, this.filePath);

      console.log(`Test data written to ${this.filePath}`);
    } catch (error) {
      console.error('Error writing Excel file:', error);
    }
  }

  /**
   * Get default test data
   */
  private getDefaultData(): RegisterTestData[] {
    return [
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
  }

  /**
   * Create login test data Excel file
   */
  createLoginTestData(fileName: string = 'login-test-data.xlsx', sheetName: string = 'Sheet1'): void {
    const loginFilePath = path.join(process.cwd(), 'test-data', fileName);

    try {
      // Ensure test-data directory exists
      const dir = path.dirname(loginFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      const worksheet = XLSX.utils.json_to_sheet(this.getDefaultLoginData());
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
      XLSX.writeFile(workbook, loginFilePath);

      console.log(`Login test data written to ${loginFilePath}`);
    } catch (error) {
      console.error('Error writing login Excel file:', error);
    }
  }

  /**
   * Get default login test data
   */
  private getDefaultLoginData(): LoginTestData[] {
    return [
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
        username: '',
        password: 'demo',
        expectedResult: 'failure',
        testDescription: 'Empty username'
      },
      {
        username: 'john',
        password: '',
        expectedResult: 'failure',
        testDescription: 'Empty password'
      },
      {
        username: 'admin',
        password: 'admin',
        expectedResult: 'failure',
        testDescription: 'Non-existent user'
      }
    ];
  }
}