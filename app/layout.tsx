import './globals.css';

export const metadata = {
  title: 'Ultra Premium Website',
  description: 'An award-winning, premium website experience.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}