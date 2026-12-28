import './globals.css'

export const metadata = {
  title: 'Elias Marga | Portfolio',
  description: 'Portfolio of Elias Marga, AI-powered full-stack and mobile developer.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
