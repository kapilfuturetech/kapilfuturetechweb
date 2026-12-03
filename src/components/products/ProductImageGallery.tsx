"use client";

import Image from "next/image";
import { createElement, useEffect, useRef, useState } from "react";
import styles from "@/styles/products/details.module.css";

type MediaKind = "video" | "model" | "image";

const mediaLabels = { video: "Video", model: "View in 3D", image: "Photo" };
const gallerySizes = "(min-width: 992px) 560px, 92vw";

function ProductModel({ src, image, name }: { src: string; image: string; name: string }) {
  const viewer = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const element = viewer.current?.querySelector("model-viewer");
    let active = true;
    const handleError = () => setFailed(true);
    const handleLoad = () => setLoaded(true);
    element?.addEventListener("error", handleError);
    element?.addEventListener("load", handleLoad);
    void import("@google/model-viewer").catch(() => {
      if (active) handleError();
    });
    return () => {
      active = false;
      element?.removeEventListener("error", handleError);
      element?.removeEventListener("load", handleLoad);
    };
  }, []);

  if (failed) return (
    <>
      <Image src={image} alt={name} fill sizes={gallerySizes} />
      <p className={styles.mediaError} role="status">The 3D model couldn’t load.</p>
    </>
  );

  return (
    <div ref={viewer} className={styles.modelViewer}>
      {createElement("model-viewer", {
        src,
        alt: `Interactive 3D model of ${name}`,
        loading: "eager",
        "camera-controls": "",
        "touch-action": "pan-y",
      })}
      {!loaded && (
        <>
          <Image src={image} alt="" fill sizes={gallerySizes} className={styles.modelPoster} />
          <span className={styles.modelLoading} role="status" aria-label="Loading 3D model" />
        </>
      )}
    </div>
  );
}

export default function ProductImageGallery({ image, name, video, model, unoptimized }: {
  image: string;
  name: string;
  video?: string;
  model?: string;
  unoptimized: boolean;
}) {
  const choices: MediaKind[] = [];
  if (video) choices.push("video");
  if (model) choices.push("model");
  choices.push("image");

  const [selected, setSelected] = useState<MediaKind>(video ? "video" : "image");
  const [modelStarted, setModelStarted] = useState(!video);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoPoster = video ? `/images/products/media/${video}.jpg` : image;
  const modelPoster = model ? `/images/products/media/${model.replace(/\.[a-f0-9]{12}\.glb$/, "-model.jpg")}` : image;
  const previews = { video: videoPoster, model: modelPoster, image };

  return (
    <div>
      <div className={styles.media}>
        {selected === "video" && video && !videoFailed ? (
          <video
            aria-label={`${name} product video`}
            src={`/vedios/${video}.mp4`}
            poster={videoPoster}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            ref={(element) => {
              if (element && element.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
                setModelStarted(true);
              }
            }}
            onLoadedData={() => setModelStarted(true)}
            onError={() => {
              setVideoFailed(true);
              setModelStarted(true);
            }}
          />
        ) : selected !== "model" && (
          <Image src={image} alt={name} fill unoptimized={unoptimized} sizes={gallerySizes} />
        )}
        {model && modelStarted && (
          <div className={styles.modelLayer} aria-hidden={selected !== "model"} inert={selected !== "model"}>
            <ProductModel src={`/glb/${model}`} image={modelPoster} name={name} />
          </div>
        )}
        {selected === "video" && videoFailed && (
          <p className={styles.mediaError} role="status">The product video couldn’t load.</p>
        )}
      </div>
      {choices.length > 1 && (
        <div className={styles.mediaChoices} role="group" aria-label={`${name} media`}>
          {choices.map((kind) => (
            <button key={kind} type="button" aria-pressed={selected === kind} onClick={() => {
              if (kind === "video") setVideoFailed(false);
              else setModelStarted(true);
              setSelected(kind);
            }}>
              <span className={styles.mediaPreview}>
                <Image src={previews[kind]} alt="" fill sizes="112px" />
                {kind !== "image" && <span className={styles.mediaBadge} aria-hidden="true">{kind === "video" ? "▶" : "3D"}</span>}
              </span>
              {mediaLabels[kind]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
