import Link from "next/link";
import "./ProjetItem.css";

export default function ProjetItem({ titre, url, img }) {
  return (
    <Link href={url}>
      <div className="projet-item">
        <img src={img} alt={`Image du projet ${titre}`} />
        <h3>{titre}</h3>
      </div>
    </Link>
  );
}
