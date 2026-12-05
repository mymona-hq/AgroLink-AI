import './globals.css';

export const metadata = {
  title: 'AgroLink AI | Smart Farming & Fair Markets',
  description: 'A Bangladesh-focused farmer platform for seasonal crop planning, crop-health screening and transparent local market connections.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
