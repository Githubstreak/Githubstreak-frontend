# Contributing to GitHubStreak

1. **Fork the repository**  
   Click the "Fork" button at the top right of this page to create your own copy of the repository.

2. **Clone your fork**  
   ```bash
   git clone https://github.com/your-username/Githubstreak-frontend.git
   ```

3. **Set up environment variables**  
   1. Copy `.env.example` to `.env`.
   2. Replace the placeholder Clerk publishable key with your own.
   3. Optionally set `VITE_API_URL` if you are running the backend locally.

   Never commit `.env`. The example file contains placeholders only.

4. **Create a new branch**  
   ```bash
   git checkout -b your-branch-name
   ```

5. **Make your changes**  
   Edit the code, then run:

   ```bash
   npm test
   npm run lint
   ```

6. **Commit and push**  
   ```bash
   git commit -m "Describe your changes here"
   git push origin your-branch-name
   ```

7. **Submit a pull request**  
   Open a pull request against `Githubstreak/Githubstreak-frontend` and describe what changed and why.

## Code of Conduct

By participating in this project, you are expected to uphold our [Code of Conduct](CODE_OF_CONDUCT.md).

## Coding style

- Follow the existing React and Tailwind patterns in `src/`.
- Keep API response mapping in `src/utils/transforms.js`.
- Add or update tests for logic and UI you change.

## Reporting issues

Open an issue on the [issue tracker](https://github.com/Githubstreak/Githubstreak-frontend/issues) with steps to reproduce, expected behavior, and screenshots when relevant.

## License

By contributing to GitHubStreak, you agree that your contributions will be licensed under the [MIT License](LICENSE).
