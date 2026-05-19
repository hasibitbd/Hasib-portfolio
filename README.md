# Hasib Portfolio Website

Full responsive React + Vite portfolio website for **Md Hasibul Islam** with a working contact form powered by **Web3Forms**.

## Features

- Responsive one-page portfolio website
- Light neumorphism design inspired by the InBio layout
- Home, Features, Portfolio, Resume, Skills, Pricing, Blog and Contact sections
- Hasib profile image included
- CV PDF included for download
- Portfolio and blog cards with local images
- Real contact form using EmailJS

## Run locally

```bash
cd "D:\Portfolio site\hasib-portfolio-emailjs-template-hzoitb7\hasib-portfolio"
npm config set registry https://registry.npmjs.org/
npm install
npm run dev
```

Then open:

```text
http://localhost:5173
```

## Contact Form (Web3Forms)

This portfolio uses **Web3Forms** for the contact form — it's simple, reliable, and doesn't require any backend.

### Your Access Key

Your Web3Forms Access Key is configured via environment variable in `.env`:

```env
VITE_WEB3FORMS_ACCESS_KEY=21ee41d3-2209-4d9e-8d2d-0b2f67716b4e
```

You can find/manage it here: [https://web3forms.com/dashboard](https://web3forms.com/dashboard)

### How it works

- Form submissions are sent directly to your email via Web3Forms API.
- No EmailJS, no complex setup.
- Includes honeypot spam protection.
- Works perfectly on localhost and after deployment.

### Changing the Access Key (optional)

If you create a new form in Web3Forms:

1. Copy the new **Access Key**
2. Open `.env` file
3. Update `VITE_WEB3FORMS_ACCESS_KEY`
4. Restart the dev server (`npm run dev`)

## Edit blog links

Open `src/App.tsx` and edit the `blogPosts` array:

```ts
link: 'https://hasibcareer.pro/',
```

## Important security note

Do not add EmailJS **Private Key** to this React project. The project only needs the **Public Key**.

## Important Notes

- The contact form is now powered by **Web3Forms** (much simpler than EmailJS).
- Submissions go directly to your email: `hasib.it.bd@gmail.com`
- Includes basic spam protection via honeypot.
- No environment variables needed for the form.
