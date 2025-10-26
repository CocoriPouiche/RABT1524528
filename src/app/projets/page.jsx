import "./page.css";
import ListeProjets from "../_components/ListeProjets";

export default async function ProjetsPage() {
  const resp = await fetch(process.env.HYGRAPH_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query MesProjetsQuery { 
          projets {
            id
            slug
            titre
            img {
              url
            }
          }
        }
      `,
    }),
  });

  const { data } = await resp.json();

  return (
    <section className="projets-section">
      <h1>Mes Projets</h1>
      <ListeProjets projets={data.projets} />
    </section>
  );
}
