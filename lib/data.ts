import "server-only";

import { normalizeChannelCount } from "./claims";
import { sanityFetch } from "./sanity/client";
import * as q from "./sanity/queries";
import type {
  AboutPage,
  BlogPage,
  ContactInfo,
  FaqPage,
  Footer,
  HomePage,
  InfoSection,
  Navbar,
  Plan,
  PlanSection,
  Post,
  Review,
  RouteIndexData,
} from "./sanity/types";

export const getHomePage = () => sanityFetch<HomePage>(q.HOME_PAGE_QUERY);
export const getAboutPage = () => sanityFetch<AboutPage>(q.ABOUT_PAGE_QUERY);
export const getFaqPage = () => sanityFetch<FaqPage>(q.FAQ_PAGE_QUERY);
export const getBlogPage = () => sanityFetch<BlogPage>(q.BLOG_PAGE_QUERY);
export const getContactInfo = () =>
  sanityFetch<ContactInfo>(q.CONTACT_INFO_QUERY);
export const getFooter = () => sanityFetch<Footer>(q.FOOTER_QUERY);
export const getNavbar = () => sanityFetch<Navbar>(q.NAVBAR_QUERY);
export const getPlanSection = () =>
  sanityFetch<PlanSection>(q.PLAN_SECTION_QUERY);

export const getInfoSections = async () =>
  (await sanityFetch<InfoSection[] | null>(q.INFO_SECTIONS_QUERY)) ?? [];

/** Plan copy in Sanity quotes its own channel count; keep it in step with lib/claims.ts. */
function withClaims(plan: Plan): Plan {
  const fix = (v: Plan["description"]) =>
    v && { ...v, en: normalizeChannelCount(v.en, "en"), fr: normalizeChannelCount(v.fr, "fr") };
  return { ...plan, shortDescription: fix(plan.shortDescription), description: fix(plan.description) };
}

export const getPlans = async () =>
  ((await sanityFetch<Plan[] | null>(q.PLANS_QUERY)) ?? []).map(withClaims);

export const getReviews = async () =>
  (await sanityFetch<Review[] | null>(q.REVIEWS_QUERY)) ?? [];

export const getPlan = async (slug: string) => {
  const plan = await sanityFetch<Plan | null>(q.PLAN_BY_SLUG_QUERY, { slug });
  return plan && withClaims(plan);
};

export async function getPostsPage(page: number, perPage: number) {
  const start = (page - 1) * perPage;
  const res = await sanityFetch<{ total: number; posts: Post[] } | null>(
    q.POSTS_PAGE_QUERY,
    { start, end: start + perPage },
  );
  return { total: res?.total ?? 0, posts: res?.posts ?? [] };
}

export const getPost = (slug: string) =>
  sanityFetch<Post | null>(q.POST_BY_SLUG_QUERY, { slug });

/** Raw data behind lib/routes.ts; use getRouteIndex() there instead of calling this directly. */
export const getRouteIndexData = async () =>
  (await sanityFetch<RouteIndexData | null>(q.ROUTE_INDEX_QUERY)) ?? { singletons: [], plans: [], posts: [] };
