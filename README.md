# Playwright Excel-Driven Test Framework

This framework allows you to run data-driven tests using Excel spreadsheets. Users can manually edit test data combinations in Excel files, and the tests will automatically pick up the changes.

## Features

- **Excel Data-Driven Testing**: Test data is read from Excel files
- **Dynamic Test Generation**: Tests are automatically generated based on Excel data
- **Unique Data Generation**: Usernames and SSNs are automatically made unique for each test run
- **Easy Data Management**: Edit test data directly in Excel without touching code

## File Structure

```
playwright-framework/
├── test-data/
│   ├── register-test-data.xlsx    # Registration test data
│   └── login-test-data.xlsx       # Login test combinations
├── tests/
│   ├── register.spec.ts           # Registration tests from Excel
│   └── login.spec.ts              # Login tests from Excel
├── pages/
│   ├── RegisterPage.ts            # Registration page object
│   └── LoginPage.ts               # Login page object
├── utils/
│   └── ExcelDataHandler.ts        # Excel operations utility
├── scripts/
│   ├── create-test-data.ts        # Create registration Excel file
│   └── create-login-data.ts       # Create login Excel file
└── README.md
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create the initial Excel test data file:
   ```bash
   npm run create-test-data
   ```

## Usage

### Editing Test Data

1. Open the Excel file: `test-data/register-test-data.xlsx`
2. Edit the data in the spreadsheet:
   - Each row represents one test case
   - Columns correspond to form fields
   - Add/remove rows to add/remove test cases

**Excel Columns:**
- `firstName`: User's first name
- `lastName`: User's last name
- `address`: Street address
- `city`: City name
- `state`: State code (e.g., CA, NY)
- `zipCode`: ZIP code
- `phone`: Phone number
- `ssn`: Social Security Number (will be made unique)
- `username`: Desired username (optional - will be made unique if provided)
- `password`: Password for registration
- `expectedResult`: Expected outcome (success/error)

## Running Tests

Run all tests:
```bash
npm test
```

Run specific test file:
```bash
npx playwright test tests/register.spec.ts
npx playwright test tests/login.spec.ts
```

Run with specific browser:
```bash
npx playwright test --browser=chromium
```

### Test Execution Flow

1. **Registration Tests**: Framework reads from `register-test-data.xlsx`
   - Each row becomes a registration test case
   - Usernames are made unique automatically
   - Tests fill registration form and verify success

2. **Login Tests**: Framework reads from `login-test-data.xlsx`
   - Each row becomes a login test case
   - Tests validate both successful and failed login scenarios
   - Supports various combinations (valid/invalid credentials, empty fields, etc.)

## Excel Files

### Registration Data: `test-data/register-test-data.xlsx`
Contains user registration test data with the following columns:
- `firstName`, `lastName`, `address`, `city`, `state`, `zipCode`
- `phone`, `ssn`, `username` (optional), `password`, `expectedResult`

### Login Data: `test-data/login-test-data.xlsx`
Contains login test combinations with the following columns:
- `username`: Login username
- `password`: Login password
- `expectedResult`: 'success' or 'failure'
- `testDescription`: Description of the test case

## Creating Test Data Files

```bash
# Create registration test data Excel file
npm run create-test-data

# Create login test data Excel file
npm run create-login-data
```

## Adding New Test Data

To add new test scenarios:

1. Open `test-data/register-test-data.xlsx`
2. Add a new row with your test data
3. Save the file
4. Run the tests - the new test case will automatically be included

## Customization

### Changing Excel File Location

Update the file path in `utils/ExcelDataHandler.ts`:

```typescript
constructor(fileName: string = 'your-custom-file.xlsx')
```

### Adding New Test Types

1. Create a new Excel file for the test type
2. Update the `ExcelDataHandler` interface for new fields
3. Create corresponding page object and test file

## Troubleshooting

- **Excel file not found**: Run `npm run create-test-data` to create the initial file
- **Tests failing**: Check that all required columns are present in Excel
- **Data not updating**: Make sure to save the Excel file after editing

## Dependencies

- `@playwright/test`: Test framework
- `xlsx`: Excel file reading/writing
- `typescript`: TypeScript support
"# Parabank_Automation_Framework" 
