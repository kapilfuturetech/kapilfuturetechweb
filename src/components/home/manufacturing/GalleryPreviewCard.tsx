import Image from "next/image";
import styles from "@/styles/home/manufacturing/manufacturing.module.css";

type GalleryPreviewCardProps = { title: string; description: string; image: string; imageOnly?: boolean };

export default function GalleryPreviewCard({ title, description, image, imageOnly = false }: GalleryPreviewCardProps) {
  return (
    <figure className={`h-full ${styles.card}`}>
      <div className={styles.media}>
        <Image src={image} alt={imageOnly ? title : ""} fill sizes="(max-width: 767px) min(86vw, 400px), 440px" />
      </div>
      {!imageOnly && (
        <figcaption className="p-4">
          <p className="font-semibold">{title}</p>
          <p className="mt-1 text-sm text-slate-700">{description}</p>
        </figcaption>
      )}
    </figure>
  );
}
