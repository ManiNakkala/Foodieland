import './globals.css';

export const metadata = {
  title: 'Foodieland - Discover Amazing Recipes',
  description: 'Your ultimate destination for delicious recipes and culinary inspiration',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}