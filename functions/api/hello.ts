// Cloudflare Pages Function, served at /api/hello.
// Every file under /functions becomes a route on the site; this one runs on
// Cloudflare's servers, not in the visitor's browser.
//
// Cloudflare attaches `request.cf` to each request with details it already
// knows about the visitor's connection (approximate location, network, etc.).
// No database or API key needed.

interface CfProperties {
	city?: string;
	country?: string; // two-letter code, e.g. "TR"
	region?: string;
	timezone?: string;
}

export const onRequestGet = ({ request }: { request: Request & { cf?: CfProperties } }) => {
	const cf = request.cf ?? {};

	return Response.json(
		{
			city: cf.city ?? null,
			country: cf.country ?? null,
			region: cf.region ?? null,
			timezone: cf.timezone ?? null,
		},
		// Location differs per visitor, so never let a cache share one answer.
		{ headers: { 'cache-control': 'no-store' } },
	);
};
