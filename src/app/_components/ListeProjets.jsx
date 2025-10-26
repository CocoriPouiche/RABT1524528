import "./ListeProjets.css";
import ProjetItem from "./ProjetItem";

export default function ListeProjets({ projets }) {
  return (
    <div className="liste-projets">
      {projets.map(({ id, titre, slug, img }) => (
        <ProjetItem
          key={id}
          url={`/projets/${slug}`}
          titre={titre}
          img={img.url}
        />
      ))}
    </div>
  );
}
