export default (sitemapContent, siteUrl) => {
	if (sitemapContent.includes("<?xml-stylesheet")) return sitemapContent;
	const withStylesheet = sitemapContent.replace('<?xml version="1.0" encoding="UTF-8"?>', '<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/assets/sitemap.xsl"?>');
	const escapedSiteUrl = siteUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const urlPattern = new RegExp(`(${escapedSiteUrl}[^<\\s]*?)(?:/|\\.html)(?=</loc>)`, "g");
	return withStylesheet.replace(urlPattern, "$1");
};
