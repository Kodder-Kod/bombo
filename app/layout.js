import './globals.css'

export const metadata = {
  title: 'Bombolulu Diagnostic Medical Centre - BDMC',
  description: 'The place for health solutions. Quality healthcare in Kaloeni, Kilifi',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}