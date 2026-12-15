import type { Metadata } from 'next';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/cormorant-garamond/latin-600-italic.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import './globals.css';

export const metadata: Metadata = {
    title: 'Artesanos Digitales | San Pedro Cholula, Puebla',
    description:
        'Desarrollamos software a medida en San Pedro Cholula, Puebla. Conoce nuestras demos de cobranza, gestión inmobiliaria y punto de venta.',
    icons: {
        icon: '/logo-ad.jpg',
        apple: '/logo-ad.jpg',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es">
            <body>{children}</body>
        </html>
    );
}
