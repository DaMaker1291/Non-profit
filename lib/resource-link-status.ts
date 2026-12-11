// ─────────────────────────────────────────────────────────────────────────────
// THE LAST LIVE LINK CHECK, RECORDED ON THE RECORD.
//
// `npm run verify:links` asks the network; this module carries the result into
// the lesson so a card can say "the publisher refused an automated check" or
// "this source could not be reached" instead of presenting a dead link as if it
// worked. It is deliberately a small, dated table: a link check is evidence with
// a timestamp, not a permanent property of a URL.
//
// A 403 is NOT a broken link. It usually means the publisher wants an account or
// blocks automated clients; the page may open for a learner. A network failure is
// `unreachable`: it may be temporary, and the record says so. Neither state is
// allowed to become "verified".
// ─────────────────────────────────────────────────────────────────────────────

export const LINK_STATUS_CHECKED_AT = "2026-12-09";

export type LinkHealth = "blocked" | "unreachable";

export interface LinkStatus {
  readonly url: string;
  readonly health: LinkHealth;
  readonly httpStatus: number | null;
  readonly checkedAt: string;
  readonly note: string;
}

export const RESOURCE_LINK_STATUS: readonly LinkStatus[] = [
  {
    url: "https://ejceel.com/index.php/journal/article/download/165/126",
    health: "blocked",
    httpStatus: 403,
    checkedAt: LINK_STATUS_CHECKED_AT,
    note: "The publisher refused an automated request (403). The article may open in a browser or through an institution.",
  },
  {
    url: "https://ir.canterbury.ac.nz/server/api/core/bitstreams/b45fa563-2f01-40a4-8673-289cdd61f519/content",
    health: "blocked",
    httpStatus: 403,
    checkedAt: LINK_STATUS_CHECKED_AT,
    note: "The repository refused an automated request (403). The thesis may open in a browser.",
  },
  {
    url: "https://onlinelibrary.wiley.com/doi/abs/10.1002/tea.10076",
    health: "blocked",
    httpStatus: 403,
    checkedAt: LINK_STATUS_CHECKED_AT,
    note: "Wiley refused an automated request (403). The paper may require an institutional subscription.",
  },
  {
    url: "https://onlinelibrary.wiley.com/doi/full/10.1155/2021/6581653",
    health: "blocked",
    httpStatus: 403,
    checkedAt: LINK_STATUS_CHECKED_AT,
    note: "Wiley refused an automated request (403). The paper may require an institutional subscription.",
  },
  {
    url: "https://pubs.acs.org/doi/10.1021/ed083p1712",
    health: "blocked",
    httpStatus: 403,
    checkedAt: LINK_STATUS_CHECKED_AT,
    note: "The American Chemical Society refused an automated request (403). The article may require a subscription.",
  },
  {
    url: "https://fg.ed.pacificu.edu/wainwright/Publications/MisconceptionsArticle.06.pdf",
    health: "unreachable",
    httpStatus: null,
    checkedAt: LINK_STATUS_CHECKED_AT,
    note: "The last automated check could not reach this source. It may be temporarily unavailable or moved.",
  },
  {
    url: "https://www.eduhk.hk/apfslt/download/v9_issue2_files/muammer.pdf",
    health: "unreachable",
    httpStatus: null,
    checkedAt: LINK_STATUS_CHECKED_AT,
    note: "The last automated check could not reach this source. It may be temporarily unavailable or moved.",
  },
];

const BY_URL = new Map(RESOURCE_LINK_STATUS.map((status) => [status.url, status]));

export function linkStatusFor(url: string | null | undefined): LinkStatus | null {
  if (!url) return null;
  return BY_URL.get(url) ?? null;
}
