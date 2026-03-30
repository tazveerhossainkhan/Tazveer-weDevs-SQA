# Tazveer E-Commerce Automated Testing Suite

A comprehensive end-to-end testing suite for the Tazveer e-commerce platform built with **Playwright** and **TypeScript**, implementing Page Object Model best practices.

## 🎯 Test Coverage

This suite automates the complete user journey:

- **Task-1: User Registration** - Register new users with unique emails
- **Task-2: User Login** - Verify authentication with registered credentials  
- **Task-3: Profile Update** - Update email, mobile, and gender information

### Key Features
✅ Sequential test execution with shared test data  
✅ Dynamic email generation to prevent duplicates  
✅ Random gender selection for profile updates  
✅ Comprehensive assertions for all updates  
✅ Reliable waits for async operations  
✅ Clean Page Object Model architecture  

## 🛠️ Tech Stack

- **Playwright** (v1.58.2) - Web automation framework
- **TypeScript** - Type-safe test code
- **Node.js** - Runtime environment

## 📋 Prerequisites

- Node.js 18+
- npm or pnpm
- Git

## 🚀 Setup & Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/Tazveer-weDevs-SQA.git
cd Tazveer-weDevs-SQA
```

2. **Install dependencies**
```bash
npm install
```

3. **Install Playwright browsers**
```bash
npx playwright install
```

## 📁 Project Structure

```
├── pages/                    # Page Object Model classes
│   ├── register.ts          # Registration page locators & actions
│   ├── login.ts             # Login page locators & actions
│   └── updateProfile.ts     # Profile update page locators & actions
├── tests/
│   └── userFlow.spec.ts     # Main test suite (3 sequential tests)
├── playwright.config.ts     # Playwright configuration
├── package.json             # Dependencies & scripts
└── README.md               # This file
```

## 🧪 Running Tests

### Run all tests (Chromium)
```bash
npx playwright test userFlow.spec.ts --project=chromium
```

### Run with UI mode (visual debugging)
```bash
npx playwright test userFlow.spec.ts --project=chromium --headed
```

### Run with debug mode
```bash
npx playwright test userFlow.spec.ts --project=chromium --debug
```

### View HTML report
```bash
npx playwright show-report
```

## 📊 Test Data

Test data is centralized in `tests/userFlow.spec.ts`:

```typescript
const TEST_DATA = {
    firstName: 'Test',
    lastName: 'User',
    email: `testuser${Date.now()}@yopmail.com`,  // Unique per run
    password: 'Pass@123',
    mobile: '01700000000',
};
```

**Email Strategy:** 
- Generates unique email using `Date.now()` to prevent duplicate registration errors
- Same email is reused across all 3 sequential tests

## 🏗️ Page Object Model (POM)

Each page has its own class with:
- **Locators** - Element selectors using role-based selectors
- **Actions** - User interactions (fill, click, etc.)
- **Return values** - Data passed to tests for assertions

### Example: LoginPage
```typescript
async login(email, password) {
    await this.email.waitFor({ state: 'visible' });
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
    await this.page.waitForURL('**/customers/**');
}
```

## 🔄 Test Execution Flow

```
Sequential Execution (test.describe.serial)
│
├─ Task-1: Register
│  └─ Register new user with dynamic email
│  └─ Assert "Registration successful."
│
└─ Authenticated Tests (test.describe + beforeEach)
   ├─ beforeEach: Login with registered credentials
   │
   ├─ Task-2: Login
   │  └─ Assert first name matches
   │
   └─ Task-3: Update Profile
      └─ Update email, mobile, and select random gender
      └─ Assert all fields updated correctly
```

## ✔️ Best Practices Implemented

| Practice | Implementation |
|----------|-----------------|
| **Explicit Waits** | `waitFor()`, `waitForURL()` |
| **Reliable Selectors** | `getByLabel()`, `getByRole()` - role-based |
| **Page Object Model** | Separate pages/ from tests/ |
| **Test Data Centralization** | Single TEST_DATA object |
| **DRY Code** | `beforeEach` hooks for repeated actions |
| **Sequential Tests** | `test.describe.serial()` for ordered execution |
| **Assertion Clarity** | `expect()` for clear failure messages |

## 🔧 Configuration

Edit `playwright.config.ts` to modify:
- Browser types (chromium, firefox, webkit)
- Timeouts (default 30s)
- Retries (CI: 2, local: 0)
- Base URL
- Screenshots/Videos on failure

## 📝 Test Reports

After running tests, view detailed HTML reports:
```bash
npx playwright show-report
```

Reports include:
- Test results (pass/fail)
- Screenshots and videos
- Timeline and traces
- Error details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-test`)
3. Commit changes (`git commit -m 'Add new test'`)
4. Push to branch (`git push origin feature/new-test`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👤 Author

Created as a comprehensive Playwright SQA testing tutorial.

---

**Happy Testing! 🚀**
