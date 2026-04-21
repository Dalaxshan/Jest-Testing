⚙️ Installation
1. Install NestJS CLI globally
# yarn global add @nestjs/cli

2. Create a new NestJS project
# nest new jest-testing
# cd jest 

3. Generate the Items resource
# nest generate resource items

Select REST API and Yes to generate CRUD entry points when prompted.

4. Install required dependencies
# yarn add @nestjs/mapped-types

5. Install testing dependencies
# yarn add --dev supertest @types/supertest

▶️ Running the App
♾️ Development mode
# yarn run start

♾️ Watch mode (auto-reload)
# yarn run start:dev

♾️ Production mode
# yarn start:prod

The server starts at: http://localhost:3000

⚙️ Running Tests

Run all unit tests
# yarn run test

Run tests in watch mode
# yarn run test:watch

Run tests with code coverage
# yarn run test:cov

Run end-to-end tests# yarn run test:e2e
