import {Geist, Geist_Mono} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans", subsets: ["latin"],
});

const oskarig2 = localFont({
    src: "../public/assets/fonts/oskari/OskariG2-SemiBold.ttf", variable: "--font-oskarig2", subsets: ["latin"],
});

const oskarig2Regular = localFont({
    src: "../public/assets/fonts/oskari/OskariG2Regular.ttf", variable: "--font-oskarig2Regular", subsets: ["latin"],
});

const oskarig2light = localFont({
    src: "../public/assets/fonts/oskari/OskariG2-Light.ttf", variable: "--font-oskarig2light", subsets: ["latin"],
});

const badaboom = localFont({
    src: "../public/assets/fonts/badaboom_bb/BadaboomBB_Reg.ttf", variable: "--font-badaboom", subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono", subsets: ["latin"],
});

export const metadata = {
    title: "The Ascendants", description: "Legends Aren’t Born, They Ascend", icons: {
        icon: '/assets/AscendantLogo.png',
    },
};

export default function RootLayout({children}) {
    return (<html lang="en">
        <body
            className={`${geistSans.variable} ${geistMono.variable} ${oskarig2.variable} ${badaboom.variable} ${oskarig2light.variable} ${oskarig2Regular.variable} antialiased`}
        >
        {children}
        </body>
        </html>);
}
