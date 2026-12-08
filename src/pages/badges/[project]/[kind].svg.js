import { apiRanges, getCatalog, number, slug } from "../../../lib/plugin-details.mjs";

const badgeKinds = ["state", "api", "downloads", "downloads-total", "build"];
const catalog = getCatalog();
const snapshotDate = catalog.pointer.snapshot_id.slice(0, 10);

function hasPoggitBadgeReference(project) {
  return project.releases.some((release) => {
    const documents = catalog.details.records[String(release.id)]?.documents || {};
    return Object.values(documents).some((document) =>
      /(?:https?:)?\/\/(?:poggit\.pmmp\.io|poggit\.jdcraft\.net)\/(?:shield\.[a-z.]+|ci\.shield)\//i.test(String(document?.content || "")),
    );
  });
}

export function getStaticPaths() {
  return [...catalog.projects.values()].filter(hasPoggitBadgeReference).flatMap((project) =>
    badgeKinds.map((kind) => ({
      params: { project: `${project.id}-${slug(project.latest.name)}`, kind },
      props: { project, kind },
    })),
  );
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  })[character]);
}

function measure(text) {
  return [...text].reduce((width, character) => {
    if (/[il|.,:;!'`]/.test(character)) return width + 3.2;
    if (/[MW@#%]/.test(character)) return width + 8.6;
    return width + 6.2;
  }, 0);
}

function stateColor(state) {
  const normalized = state.toLowerCase();
  if (normalized.includes("approved")) return "#4c1";
  if (normalized.includes("pending") || normalized.includes("review")) return "#dfb317";
  if (normalized.includes("reject") || normalized.includes("fail")) return "#e05d44";
  return "#9f9f9f";
}

function renderBadge(label, value, color, title) {
  const labelWidth = Math.max(34, Math.ceil(measure(label) + 14));
  const valueWidth = Math.max(28, Math.ceil(measure(value) + 14));
  const width = labelWidth + valueWidth;
  const safeLabel = escapeXml(label);
  const safeValue = escapeXml(value);
  const safeTitle = escapeXml(title);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="20" role="img" aria-label="${safeTitle}"><title>${safeTitle}</title><linearGradient id="s" x2="0" y2="100%"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-opacity=".12"/></linearGradient><clipPath id="r"><rect width="${width}" height="20" rx="3"/></clipPath><g clip-path="url(#r)"><rect width="${labelWidth}" height="20" fill="#555"/><rect x="${labelWidth}" width="${valueWidth}" height="20" fill="${color}"/><rect width="${width}" height="20" fill="url(#s)"/></g><g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,sans-serif" font-size="11" text-rendering="geometricPrecision"><text x="${labelWidth / 2}" y="14">${safeLabel}</text><text x="${labelWidth + valueWidth / 2}" y="14">${safeValue}</text></g></svg>`;
}

export function GET({ props }) {
  const { project, kind } = props;
  const release = project.latest;
  let label, value, color = "#007ec6";

  switch (kind) {
    case "state":
      label = "state";
      value = release.state_name || "Not recorded";
      color = stateColor(value);
      break;
    case "api":
      label = "API";
      value = apiRanges(release);
      break;
    case "downloads":
      label = "downloads";
      value = number(release.downloads);
      break;
    case "downloads-total":
      label = "total downloads";
      value = number(project.totalDownloads);
      break;
    case "build":
      label = "archived build";
      value = release.build_number == null ? "Not recorded" : `#${release.build_number}`;
      color = "#6e7781";
      break;
    default:
      return new Response("Not found", { status: 404 });
  }

  const title = kind === "build"
    ? `Archived Poggit release build ${value}; CI result not recorded; snapshot ${snapshotDate}`
    : `Poggit Archive ${label}: ${value}; snapshot ${snapshotDate}`;
  return new Response(renderBadge(label, value, color, title), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
