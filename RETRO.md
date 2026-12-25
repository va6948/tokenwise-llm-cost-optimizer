# RETRO.md

## 1. What was the most challenging part of building TokenWise?

The most challenging part of building TokenWise was implementing the cost calculation logic and connecting the different parts of the application. I had to work with Next.js, TypeScript, API routes, and workload data.

Understanding how input tokens, output tokens, caching savings, and batch processing affect the total monthly cost required careful attention. I also encountered errors during development, including issues with function placement, duplicate variables, and missing environment configuration.

I resolved these issues step by step by checking the code, correcting errors, and testing the application again. This experience helped me understand the importance of debugging and testing in web development.

## 2. What technical skills did you learn during this project?

During this project, I gained practical experience with Next.js, React, TypeScript, and Tailwind CSS. I learned how to create pages, build forms, manage application state, and store workload information using browser localStorage.

I also learned how to create API routes and connect an external AI service using the Groq SDK. The plain-English intake feature helped me understand how an LLM can extract structured information from natural-language descriptions.

Working on the cost engine improved my understanding of mathematical calculations, data validation, and separating backend logic from frontend components.

## 3. What would you improve if you had more time?

If I had more time, I would improve the accuracy and reliability of the pricing catalogue. I would verify all model IDs and pricing details directly against official provider documentation and add automated tests for different cost calculation scenarios.

I would also improve the user interface by adding clearer explanations of model recommendations and savings calculations.

Other improvements would include user accounts, secure storage of saved results, shareable result links, and more comprehensive error handling. I would also add monitoring and rate limits to control AI API usage.

## 4. What did you learn about using AI in application development?

This project helped me understand how AI can make an application easier to use. Instead of requiring users to enter every workload value manually, TokenWise can use a Groq-powered LLM to extract information from a plain-English description.

I learned that an LLM should not be trusted blindly. Its output must be checked and validated before it is used in calculations.

I also learned the importance of keeping API keys on the server side and protecting them using environment variables.

The project showed me that AI works best when combined with reliable application logic and proper validation.

## 5. What would you do differently when starting your next project?

For my next project, I would spend more time planning the application architecture and defining requirements before writing code.

I would divide the project into smaller tasks and test each feature before moving to the next one. I would also create documentation and maintain a development log from the beginning.

I would use Git commits regularly to track changes and make it easier to recover from mistakes. I would verify external API documentation before integrating third-party services.

Most importantly, I would focus on building a reliable and secure application rather than only concentrating on completing the visible features.