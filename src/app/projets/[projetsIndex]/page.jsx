import ClientProjet from "./ClientProjet";

export default async function ProjetPage({ params }) {
  const { projetsIndex } = params;

  const response = await fetch(process.env.HYGRAPH_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query UnProjetQuery($slug: String!) {
          projet(where: {slug: $slug}) {
            titre
            context
            approche
            img {
              url
            }
          }
        }
      `,
      variables: { slug: projetsIndex },
    }),
  });

  const { data } = await response.json();

  return (
    <ClientProjet
      titre={data.projet.titre}
      context={data.projet.context}
      approche={data.projet.approche}
      img={data.projet.img.url}
    />
  );
}
