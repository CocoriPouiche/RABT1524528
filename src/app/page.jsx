'use client';
import React from "react";
import Accueil from "./_components/accueil";
import styles from "./page.module.css";

export default function Page() {
  return (
    <main className={styles.main}>
      <Accueil />
    </main>
  );
} 
