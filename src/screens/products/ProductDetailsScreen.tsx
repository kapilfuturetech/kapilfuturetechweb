import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/home/contact/ContactForm";
import ProductBrochureDialog from "@/components/products/ProductBrochureDialog";
import ProductImageGallery from "@/components/products/ProductImageGallery";
import { getProductBrochure } from "@/data/products/product-brochures";
import { catalogProducts } from "@/data/products/catalog-products";
import { productMedia } from "@/data/products/product-media";
import { companyContact } from "@/config/site";
import styles from "@/styles/products/details.module.css";

export default function ProductDetailsScreen({ slug }: { slug: string }) {
  const product = catalogProducts.find((item) => item.slug === slug);
  if (!product) notFound();

  const { overview, specifications, capabilities, platforms, firmware, applications, includedItems, source, download } = product;
  const detailImage = product.detailImage ?? product.image;
  const brochure = getProductBrochure(slug);
  const category = product.category === "hardware" ? "Hardware" : "Software";
  const related = catalogProducts.filter((item) => item.category === product.category && item.slug !== slug).slice(0, 3);

  return (
    <main className={styles.page}>
      <div className="container-xl">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href={`/products#${product.category}`}>{category}</Link>
          <span aria-current="page">{product.name}</span>
        </nav>
        <section className={styles.hero} aria-labelledby="product-title">
          <ProductImageGallery
            key={slug}
            name={product.name}
            image={detailImage}
            unoptimized={product.category === "software" && !detailImage.startsWith("/")}
            {...productMedia[slug]}
          />
          <div>
            <p className={styles.category}>{category}</p>
            <h1 id="product-title">{product.name}</h1>
            <p className={styles.description}>{overview ?? product.description}</p>
            {product.features.length > 0 && (
              <ul className={styles.features}>
                {product.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            )}
            <div className={styles.actions}>
              <a className={styles.primary} href="#product-enquiry">Enquire about this product</a>
              {brochure && <ProductBrochureDialog email={companyContact.email} product={product.name} />}
              {download && <a className={styles.secondary} href={download}>{slug === "fleet-management" ? "Open fleet platform" : "Download software"}</a>}
              {product.category === "software" && specifications && <a className={styles.secondary} href="#specifications">View specifications</a>}
              {source && !specifications && <a className={styles.secondary} href={source}>Manufacturer reference ↗</a>}
            </div>
          </div>
        </section>
        <nav aria-label="On this page" className={styles.jumpLinks}>
          {includedItems && <a href="#whats-included">What’s included</a>}
          {capabilities && <a href="#capabilities">Capabilities</a>}
          {specifications && <a href="#specifications">Specifications</a>}
          {platforms && <a href="#compatibility">Compatibility</a>}
          {applications && <a href="#applications">Applications</a>}
          <a href="#related-products">Related products</a>
        </nav>
        {includedItems && (
          <section className={styles.section} id="whats-included" aria-labelledby="included-title">
            <h2 id="included-title">What’s included</h2>
            <ul className={styles.applicationList}>
              {includedItems.map((item) => <li className={styles.card} key={item}>{item}</li>)}
            </ul>
            <p className="mt-3 text-sm text-slate-700">
              This list reflects the pictured kit. <a className="underline" href="#product-enquiry">Confirm the packing list</a> when ordering.
            </p>
          </section>
        )}
        {capabilities && (
          <section className={styles.section} id="capabilities" aria-labelledby="capabilities-title">
            <h2 id="capabilities-title">Features and capabilities</h2>
            <div className={styles.capabilities}>
              {capabilities.map(([title, description]) => (
                <article className={styles.card} key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        {specifications && (
          <section className={styles.section} id="specifications" aria-labelledby="specifications-title">
            <h2 id="specifications-title">Technical specifications</h2>
            <div className={styles.tableWrap}>
              <table aria-labelledby="specifications-title" className={styles.table}>
                <thead><tr><th scope="col">Parameter</th><th scope="col">Specification</th></tr></thead>
                <tbody>
                  {specifications.map(([label, value]) => (
                    <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            {source && <a className={styles.source} href={source}>Manufacturer reference ↗</a>}
          </section>
        )}
        {platforms && (
          <section className={styles.section} id="compatibility" aria-labelledby="compatibility-title">
            <h2 id="compatibility-title">Compatible platforms</h2>
            <ul className={styles.applicationList}>
              {platforms.map((platform) => <li className={styles.card} key={platform}>{platform}</li>)}
            </ul>
            {firmware && (
              <div className="mt-4">
                <h3 className="font-bold">Firmware support</h3>
                <p className="mt-1">{firmware.join(" and ")}</p>
              </div>
            )}
          </section>
        )}
        {applications && (
          <section className={styles.section} id="applications" aria-labelledby="applications-title">
            <h2 id="applications-title">Applications</h2>
            <ul className={styles.applicationList}>
              {applications.map((application) => <li className={styles.card} key={application}>{application}</li>)}
            </ul>
          </section>
        )}
        <section className={styles.section} id="related-products" aria-labelledby="related-title">
          <div className={styles.sectionHeader}>
            <h2 id="related-title">More {category.toLowerCase()} products</h2>
            <Link href={`/products#${product.category}`}>View catalog →</Link>
          </div>
          <div className={styles.related}>
            {related.map((item) => (
              <Link className={styles.card} href={`/products/${item.slug}`} key={item.slug}>
                <div className={styles.thumbnail}>
                  <Image src={item.image} alt="" fill unoptimized={item.category === "software" && !item.image.startsWith("/")} sizes="(min-width: 992px) 350px, 80vw" />
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </section>
        <section id="product-enquiry" className={styles.section} aria-labelledby="product-enquiry-title">
          <h2 id="product-enquiry-title">Product enquiry</h2>
          <p className={styles.dialogIntro}>Leave your contact details and we’ll get back to you about {product.name}.</p>
          <div className={styles.enquiryForm}>
            <ContactForm email={companyContact.email} product={product.name} />
          </div>
        </section>
      </div>
    </main>
  );
}
