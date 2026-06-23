This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Deploy on Netlify with Forms

This project is configured for Netlify deployment with complete form submission support.

### Prerequisites
- GitHub/GitLab/Bitbucket account with this repository
- Netlify account (free at [netlify.com](https://netlify.com))

### Deployment Steps

1. **Push to git repository**
   ```bash
   git add .
   git commit -m "Setup Netlify deployment with forms"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "New site from Git"
   - Select your repository
   - Build settings should auto-detect (Next.js template)
   - Click "Deploy site"

3. **Verify Form Detection**
   - After deployment, go to your site's **Netlify Dashboard**
   - Navigate to **Forms** section
   - You should see the "contact" form listed
   - If not visible, check the **Build logs** for issues

### Forms Configuration

The site includes Netlify Forms with:

✅ **Honeypot spam protection** - Automatically filters bot submissions
✅ **reCAPTCHA v2 protection** - Available for additional bot protection (requires setup in Netlify dashboard)
✅ **Form submission redirect** - Submissions redirect to `/thank-you` page
✅ **All required fields named** - Each form field has a proper `name` attribute

### Form Fields

- `name` - Full name (required)
- `phone` - Phone number (optional)
- `email` - Email address (required)
- `service` - Service selection (required)
- `message` - Message content (required)

### Testing Forms Locally

**Note:** Netlify Forms only work after deployment. To test locally:
1. Deploy to Netlify
2. Visit your deployed site and submit the form
3. Check the Forms dashboard for submissions

### Monitoring Submissions

Track form submissions in your Netlify dashboard:
1. Site dashboard → **Forms**
2. Click "contact" form
3. View all submissions with timestamps and details

### Troubleshooting

**Form not appearing in Netlify Forms dashboard:**
- Verify build completed successfully
- Check that `netlify.toml` exists in root directory
- Ensure `public/netlify-forms.html` contains the hidden form definition
- Clear Netlify cache and redeploy

**Form submissions not working:**
- Verify form action points to `/thank-you`
- Check browser console for errors
- Review Netlify function logs in dashboard

For more information, see the [Netlify Forms documentation](https://docs.netlify.com/forms/setup/).
