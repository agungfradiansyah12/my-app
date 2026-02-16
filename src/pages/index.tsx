import Head from "next/head";
import Image from "next/image";
import { Inter } from "next/font/google";
import styles from "@/styles/Home.module.css";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <div>
      <main className={`${styles.main} ${inter.className}`}>
        <h1>Welcome to My Next.js App</h1>
        <p>nama saya Agung Fradiansyah kelas TI3E</p>
      </main>
    </div>
  );
}
