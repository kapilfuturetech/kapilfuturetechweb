const configuredSiteUrl = process.env.SITE_URL?.trim();

export const site = {
  url: configuredSiteUrl && (
    configuredSiteUrl.includes("://") ? configuredSiteUrl : `https://${configuredSiteUrl}`
  ),
};

export const companyContact = {
  email: "info@kapilfuturetech.com",
  phone: "+91 9247575988",
  phoneHref: "tel:+919247575988",
  address: "2nd Floor, Kapil Kavuri Hub, Financial District, Nanakramguda, Hyderabad – 500032, India",
};
