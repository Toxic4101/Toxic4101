
# AI Gaming Wallet

This is a play-to-earn web application powered by the Gemini AI API. It features a complete frontend, a backend serverless API, and an integrated payment gateway setup.

## Deployment

This project is configured for one-click deployment on [Vercel](https://vercel.com/).

1.  **Push to GitHub:** Create a new GitHub repository and push all these files to it.
2.  **Import to Vercel:** In your Vercel dashboard, import the GitHub repository.
3.  **Add Environment Variables:** Before deploying, add your secret keys in the Vercel project settings:
    - `API_KEY` (Your Google Gemini API Key)
    - `PAYFAST_MERCHANT_ID`
    - `PAYFAST_MERCHANT_KEY`
    - `PAYFAST_PASSPHRASE`
4.  **Deploy:** Click the "Deploy" button.

Once deployed, visit the Vercel URL and turn off "Developer Mode" in the Admin panel to connect to the live backend.
