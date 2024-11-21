
import { Inter } from "next/font/google";
import { AuthWrapper } from "./authWrapper";
import './style.scss'

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <AuthWrapper>
      {children}
    </AuthWrapper>
  );
}
