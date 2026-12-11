# bhasha (Language Translation & Learning App)

A lightweight, offline-first language translation and learning application built entirely with **Vanilla JavaScript**.

Designed for low-powered devices, remote areas with limited internet connectivity, and families who prefer screen-based learning without internet access.

## About the Project

This project uses a rule-based translation approach instead of relying on external translation APIs or AI services.

The goal is to make language translation and learning accessible without requiring powerful hardware, continuous internet connectivity, or complicated installations.

The application runs entirely on the client side. Its pages and required resources can be made available offline, allowing users to continue using it without an internet connection.

It can also be useful for parents who want their children to use educational digital tools while staying away from internet access, online distractions, and unnecessary exposure to online content.

The codebase was initially developed through vibe coding. As a result, some functions may be difficult to understand or manually review.

We welcome contributors who want to improve documentation, add meaningful comments, simplify complicated functions, and increase translation accuracy.

## Why This Project?

We believe language learning should not depend on internet availability, expensive devices, or online services.

This application aims to serve:

- Students learning new languages.
- People living in remote areas with limited connectivity.
- Users with low-powered devices.
- Schools and educational environments with limited internet access.
- Parents who want their children to use educational applications without internet connectivity.
- Anyone who prefers offline tools over internet-dependent applications.

## Core Principles

- **Offline-First:** The application works without an internet connection.
- **Child-Friendly Offline Learning:** Parents can provide an educational tool without requiring children to access the internet.
- **Lightweight:** Designed for low-powered devices and limited hardware resources.
- **100% Client-Side:** All application logic runs directly in the browser.
- **Vanilla JavaScript:** The entire application logic must remain in Vanilla JavaScript.
- **No Dependencies:** No external libraries, frameworks, or runtime packages.
- **No Network Requests:** No external APIs, CDNs, remote scripts, or runtime downloads.
- **No WebAssembly:** WASM modules and binaries are not permitted.
- **Self-Contained:** Downloading the complete source code and required local assets should be sufficient to run the application. No additional runtime resources should need to be downloaded.
- **Rule-Based Translation:** Translation logic is maintained within the codebase.
- **Beginner-Friendly:** Code should remain understandable and approachable for new contributors.

## Contribution Areas

Contributors are welcome to work on:

1. **Documentation:** Explain existing functions, algorithms, and translation rules.
2. **Code Comments:** Add meaningful comments to difficult-to-understand sections.
3. **Translation Accuracy:** Improve grammatical rules, vocabulary, sentence handling, and contextual accuracy.
4. **Parser Improvements:** Improve sentence segmentation, linker detection, and grammatical analysis.
5. **Code Readability:** Refactor unnecessarily complicated functions into simpler, understandable code.
6. **Testing:** Identify incorrect translations and contribute test cases.
7. **Language Learning:** Improve learning-related functionality and explanations.

Documentation and code comments are particularly valuable contributions. Even if you cannot improve the translation algorithm, helping others understand the existing implementation is a meaningful contribution.

## About Vibe Coding

**This project embraces vibe coding!**

Contributions are welcome regardless of whether the code is written manually, AI-assisted, or entirely vibe-coded.

We do not believe code should be judged by how it was written, but by how well it works and how easy it is to understand and maintain.

Vibe-coded pull requests will not be restricted simply because they are AI-generated.

However, contributions should:

- Preserve or improve translation and parser accuracy.
- Keep the codebase beginner-friendly.
- Avoid unnecessary complexity.
- Preserve offline functionality and the existing architecture.
- Avoid noticeable regressions in existing functionality.

AI-assisted development is encouraged. We want contributors to focus on solving problems rather than worrying about how their code was produced.

## What We Mean by Performance

In this project, performance primarily means **translation and parser accuracy, not execution speed**.

Parsing already takes milliseconds, so optimizing execution time is not a priority over improving correctness.

We encourage contributions that:

- Improve grammatical understanding.
- Reduce incorrect translations.
- Handle complex sentences more accurately.
- Improve linker and clause detection.
- Reduce parsing ambiguities.
- Preserve meaning and context during translation.

A change that makes parsing slightly more computationally expensive may still be valuable if it significantly improves accuracy without causing noticeable usability problems.

## Technical Restrictions

To maintain the project's lightweight and offline-first architecture, the following restrictions apply:

| Allowed | Not Allowed |
|---|---|
| Vanilla JavaScript | JavaScript frameworks |
| Local HTML and CSS | External CDNs |
| Local assets | Remote assets |
| Browser APIs | External APIs |
| Local storage | Remote databases |
| Service workers | Runtime downloads |
| Local JSON data | External data services |
| Pure JavaScript algorithms | WebAssembly |
| Offline caching | Network-dependent functionality |

All application logic must remain in Vanilla JavaScript.

Downloading the repository and its required local resources must be sufficient to run the application. No additional runtime downloads should be necessary.

## Contribution Guidelines

- Beginners are welcome.
- Focus on readability and maintainability.
- Preserve the existing architecture.
- Do not introduce external dependencies, frameworks, APIs, or network requests.
- Do not introduce WebAssembly or downloaded runtime binaries.
- Keep offline functionality intact.
- Prioritize translation accuracy over unnecessary execution-speed optimization.
- Explain significant changes in pull requests.
- Include examples or test cases when modifying translation rules.

## Development Philosophy

Our priorities are:

1. **Accuracy:** Translation and parsing should produce meaningful and grammatically correct results.
2. **Readability:** Contributors should be able to understand and modify the code.
3. **Accessibility:** The application should work on low-powered devices and in areas with limited connectivity.
4. **Privacy and Offline Availability:** Users should not need to connect to the internet to use core learning and translation features.
5. **Simplicity:** Prefer understandable implementations over unnecessarily complicated architecture.
6. **Maintainability:** Make future improvements easier for everyone.

A simple function that contributors can understand and improve is preferred over an unnecessarily complex implementation.

We are not trying to build the most complicated translation engine. We want to build an accessible, understandable, and increasingly accurate one.

## Getting Started

No installation, package manager, or build process is required.

1. Clone or download the repository.
2. Open the main HTML file in your browser.
3. Start using the application.

For offline usage, ensure the required pages and assets are available locally or have been cached beforehand.

## License

See the repository's LICENSE file for usage and contribution permissions.

---

## Every Contribution Matters!

You don't need to be an expert linguist or experienced JavaScript developer to contribute.

You can:
- Explain a complicated function.
- Add comments to an undocumented section.
- Fix an incorrect translation.
- Improve a grammatical rule.
- Suggest a better parsing approach.
- Make the code easier for beginners to understand.

**Even a small contribution can help make language learning more accessible to people around the world.**

Let's break language barriers, not hardware or internet barriers!
