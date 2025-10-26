"use client";
import "./ClientProjet.css";

export default function ClientProjet ({ titre, context, approche, img }) {
    return (
        <section className="projet-page">

            <h1>{titre}</h1>
            <img src={img} alt={`Image du projet ${titre}`} />
            <div className="projet-details">
                <h2>Contexte</h2>
                <p>{context}</p>
                <h2>approche</h2>
                <p>{approche}</p>
            </div>
            
        </section>
    )
}