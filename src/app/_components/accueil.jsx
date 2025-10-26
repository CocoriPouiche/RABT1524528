"use client";

import React, { useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { useAudio } from "../_contexts/AudioContext";
import "./accueil.css";

export default function Accueil() {
  const router = useRouter();
  const phrasesRef = useRef([]);
  const auteurRef = useRef();

  const { changeSource } = useAudio(false); // Le false c'est pour que l'audio ne s'arrêt pas.

  const audios = [
    "/audio/1.mp3",
    "/audio/2.mp3",
    "/audio/3.mp3",
    "/audio/4.mp3",
  ];

  // La fonctione qui récupère chaque phrase
  const addToRefs = (el) => {
    if (el && !phrasesRef.current.includes(el)) {
      phrasesRef.current.push(el);
    }
  };

  useEffect(() => {
    const tl = gsap.timeline({ paused: true });

    // La section animation, plus, l'audio pour chaque phrase qui s'affiche.
    phrasesRef.current.forEach((phrase, i) => {
      tl.call(() => {
        // Note: l'audio joue le son correspondant à la phrase qui est montré dans l'accueil, après chaque animation de texte.
        // De plus, chatgpt.com m'a aidé pour cette ligne audio, car je ne savais pas comment utiliser l'audio vu que j'utilise
        // un tableau, qui était différent de l'exemple du prof
        if (audios[i]) changeSource(audios[i], true);
      });

      tl.fromTo( 
        phrase,
        { opacity: 0, y: 50, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 3, ease: "power2.out" }
      ).to(phrase, { opacity: 0, y: -50, duration: 2, delay: 0.5 });
    });

    tl.fromTo(
      auteurRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );

    // Envoie l'utilisateur vers ma liste de projets après l'anim d'accueil.
    tl.call(() => router.push("/projets"));

    // Quand l'utilisateur clique, ça démarre le GSAP de la page.
    const handleClick = () => tl.restart();
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, [router, changeSource]);

  return (
    <section className="accueil">

      <div ref={addToRefs} className="phrase">
        L’imagination est le commencement de la création.
      </div>
      <div ref={addToRefs} className="phrase">
        Vous imaginez ce que vous désirez.
      </div>
      <div ref={addToRefs} className="phrase">
        Vous voulez ce que vous imaginez.
      </div>
      <div ref={addToRefs} className="phrase">
        Enfin, vous créez ce que vous voulez.
      </div>
      <div ref={auteurRef} className="auteur">
        - George Bernard Shaw
      </div>

    </section>
  );
}
