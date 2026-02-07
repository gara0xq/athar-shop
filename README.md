# Athat Store - Handcrafted Products Store

**Status**: ✅ Firebase Integration Complete

## 🚀 Quick Start

### Prerequisites
- Node.js & npm installed ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- Firebase project (create at [firebase.google.com](https://firebase.google.com))

### Setup

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to project directory
cd athat-store

# Step 3: Install dependencies
npm install

# Step 4: Configure Firebase
# Copy .env.example to .env.local and add your Firebase credentials
cp .env.example .env.local

# Step 5: Start development server
npm run dev
```

## 🔥 Firebase Integration

This project uses Firebase Firestore to manage products dynamically. 

### Quick Setup
1. Copy `.env.example` to `.env.local`
2. Add your Firebase credentials
3. Create `products` collection in Firestore
4. Add product documents

**See [QUICK_START.md](./QUICK_START.md) for detailed instructions**

### Available Documentation
- [QUICK_START.md](./QUICK_START.md) - Fast setup guide
- [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) - Detailed Firebase setup
- [INTEGRATION_CHECKLIST.md](./INTEGRATION_CHECKLIST.md) - Complete checklist
- [VERIFICATION.md](./VERIFICATION.md) - Verification and status

## 📚 Product Data Structure

```json
{
  "name": "Product Name",
  "nameAr": "اسم المنتج",
  "price": 450,
  "image": "https://example.com/image.jpg",
  "category": "Candles",
  "stock": 5,
  "deliveryDays": 2
}
```

## 🛠 Development

### Available Scripts

```sh
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
npm run lint         # Run ESLint
```

### Project Structure

```
src/
├── lib/
│   ├── firebase.ts              # Firebase configuration
│   ├── productController.ts     # Product data functions
│   └── utils.ts
├── pages/
│   ├── Index.tsx               # Home page (featured products)
│   ├── Shop.tsx                # Shop page (all products)
│   ├── Cart.tsx
│   ├── Customize.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   └── NotFound.tsx
├── components/
│   ├── layout/
│   ├── ui/
│   └── ...
├── contexts/
│   ├── CartContext.tsx
│   ├── LanguageContext.tsx
│   └── ThemeContext.tsx
└── App.tsx
```

## 🎯 Features

- ✅ Dynamic products from Firebase
- ✅ Real-time product updates
- ✅ Shopping cart system
- ✅ Bilingual support (English/Arabic)
- ✅ Theme switching (Dark/Light)
- ✅ Customizable products
- ✅ Responsive design
- ✅ Loading states
- ✅ Error handling
- ✅ TypeScript support

## 🔒 Environment Variables

Create `.env.local` with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Note**: `.env.local` is in `.gitignore` - never commit credentials!

## 📝 How to Edit

### Using an IDE (Recommended)

Clone and work locally:
```sh
git clone <YOUR_GIT_URL>
cd athat-store
npm i
npm run dev
```

### Edit on GitHub

- Navigate to desired file
- Click the "Edit" button (pencil icon)
- Make changes and commit

### Using GitHub Codespaces

- Go to main repository page
- Click "Code" → "Codespaces"
- Click "New codespace"

## 🌐 Available Endpoints

- `/` - Home page
- `/shop` - Shop page (all products)
- `/customize` - Customize products
- `/cart` - Shopping cart
- `/about` - About us
- `/contact` - Contact page

## 📦 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **shadcn/ui** - Component library
- **Firebase** - Backend & Firestore
- **React Router** - Routing
- **React Query** - Data fetching
- **Sonner** - Toast notifications

## 🧪 Testing

```sh
npm run test         # Run tests once
npm run test:watch   # Watch mode
```

## 🚀 Deployment

Build for production:
```sh
npm run build
```

This creates an optimized build in the `dist/` directory.

## 📖 Project Info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

Changes can be made via Lovable and will sync to this repository.

## 🆘 Troubleshooting

### Products not loading?
- Check `.env.local` has Firebase credentials
- Ensure `products` collection exists in Firestore
- Check browser console for errors

### Build errors?
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm i`
- Clear cache: `npm cache clean --force`

### Need help?
- See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
- See [QUICK_START.md](./QUICK_START.md)
- Check Firebase console

## 📄 License

This project is part of Lovable.

## 🎉 Ready to Start?

1. Configure Firebase credentials in `.env.local`
2. Add products to Firestore
3. Run `npm run dev`
4. See products load automatically!

For detailed setup, see [QUICK_START.md](./QUICK_START.md)
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
