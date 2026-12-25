# TokenWise – Project Retrospective

## 1. What was the most challenging part of building TokenWise?

The most challenging part of building TokenWise was implementing the cost calculation logic and connecting the different parts of the application. I had to work with Next.js, TypeScript, API routes, workload data, and external AI services while making sure they worked together correctly.

Understanding how input tokens, output tokens, caching savings, and batch processing affect the total monthly cost required careful attention. I also had to consider how different providers use different pricing structures and how optimization methods should be applied without counting the same savings twice.

During development, I encountered several errors, including duplicate variables, incorrect function placement, missing environment configuration, and problems with calculation results. I resolved these issues step by step by examining the code, correcting errors, and testing the application again.

I also learned that a successful production build does not automatically guarantee that every feature works correctly in a live deployment. Testing the deployed application was important.

This experience taught me the importance of debugging, validating calculations, maintaining organized code, and testing individual features before considering a project complete.

## 2. What technical skills did you learn during this project?

During this project, I gained practical experience with Next.js, React, TypeScript, and Tailwind CSS. I learned how to create pages, build forms, manage application state, and store workload information using browser localStorage.

I also learned how to create API routes and connect an external AI service using the Groq SDK. The plain-English workload intake feature helped me understand how a large language model can extract structured information from natural-language descriptions and return values that can be used by an application.

Working on the cost calculation engine improved my understanding of mathematical calculations, input validation, and separating backend logic from frontend components. I also learned how to organize model pricing information and use that data to calculate estimated API expenses.

Another important skill I developed was software testing. I used Vitest to write automated tests for cost calculations, including caching, batch processing, and avoiding double-counting. I also used ESLint and production builds to check code quality.

Finally, I gained experience with Git, GitHub, GitHub Actions, environment variables, and Vercel deployment. These skills helped me understand the complete development workflow.

## 3. What would you improve if you had more time?

If I had more time, I would focus on improving the accuracy, reliability, and completeness of TokenWise. One important improvement would be maintaining a thoroughly verified pricing catalogue. Model availability, model identifiers, input prices, output prices, caching prices, and batch discounts should be checked against official provider documentation regularly.

I would also expand the automated testing suite. The current cost calculation tests cover several important scenarios, but additional tests are needed for unusual inputs, provider-specific pricing rules, long-context pricing, and different combinations of optimization settings.

Another improvement would be making model recommendations more informative. Instead of showing only estimated cost differences, the application could explain the assumptions behind each recommendation and help users compare model quality, speed, and cost.

I would also implement features such as user authentication, securely saved reports, and shareable result links. These would make the application more useful for users who want to review their analyses later.

Finally, I would improve API protection through rate limiting, usage monitoring, and better error handling. These improvements would make TokenWise more reliable and suitable for real-world use.

## 4. What did you learn about using AI in application development?

This project helped me understand how artificial intelligence can make an application easier and more convenient to use. Instead of requiring users to enter every workload value manually, TokenWise provides a plain-English intake feature that uses a Groq-powered language model to extract information from a natural-language description.

I learned how to connect an LLM to a Next.js backend using the Groq SDK and how to request structured information from the model. I also understood the importance of validating the model's output before allowing it to influence application calculations.

One important lesson was that an LLM should not be trusted blindly. It can misunderstand a description or return incomplete information. Therefore, the application needs validation, clear error messages, and an opportunity for users to review the extracted values.

I also learned that API keys must be protected using environment variables and should never be exposed in frontend code or committed to a public repository.

Most importantly, this project showed me that AI should support reliable application logic rather than replace it. The LLM handles natural-language extraction, while the deterministic backend performs the cost calculations.

## 5. What would you do differently when starting your next project?

When starting my next project, I would spend more time planning the application architecture and defining requirements before writing code. Having a clear understanding of the expected features, technologies, data flow, and deliverables would help me avoid unnecessary changes during development.

I would divide the project into smaller tasks and complete them one at a time. I would also test each feature before moving to the next stage instead of waiting until the end to identify problems.

Another change would be to maintain documentation and a development log from the beginning. Recording the work completed, errors encountered, solutions implemented, and tests performed would make it easier to track progress and prepare final project documentation.

I would also use Git commits more consistently throughout development. Regular commits would help me track changes, understand the development history, and recover from mistakes more easily.

For integrations with external services, I would read official documentation and verify API details before implementing them. I would also plan security measures, input validation, and error handling early in the project.

Overall, I would focus on balancing functionality, reliability, security, testing, and documentation rather than concentrating only on completing visible features. This project taught me that good planning and consistent testing are essential parts of software development.