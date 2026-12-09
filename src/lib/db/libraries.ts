import { ObjectId, type Filter, type Sort } from "mongodb";
import { getCollection } from "@/lib/db/mongodb";
import { normalizeUrl } from "@/lib/extractor/url-safety";
import {
  CATEGORIES,
  resolveCoverImage,
  type LibraryQueryParams,
  type LibraryRecord,
  type LibraryStatus,
  type PlacementTier,
  type PricingTier,
  type SubmissionRecord,
  type SubmissionStatus,
  type SubmissionType,
} from "@/lib/types/library";

interface LibraryMongoDoc {
  _id: ObjectId;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  websiteUrl: string;
  normalizedUrl: string;
  docsUrl: string | null;
  githubUrl: string | null;
  ogImageUrl: string | null;
  twitterImageUrl: string | null;
  logoUrl: string | null;
  coverImageUrl: string | null;
  categories: string[];
  frameworks: string[];
  styling: string[];
  pricing: PricingTier;
  license: string | null;
  features: string[];
  tags?: string[];
  verified?: boolean;
  installCommand?: string | null;
  featured: boolean;
  status: LibraryStatus;
  placementTier: PlacementTier;
  views: number;
  bookmarksCount: number;
  popularityScore: number;
  createdAt: Date;
  updatedAt: Date;
}

interface SubmissionMongoDoc {
  _id: ObjectId;
  type: SubmissionType;
  libraryName: string;
  websiteUrl: string;
  normalizedUrl: string;
  targetLibrarySlug: string | null;
  categories: string[];
  description: string;
  submitterName: string | null;
  submitterEmail: string;
  relationship: "creator" | "maintainer" | "community";
  notes: string | null;
  status: SubmissionStatus;
  createdAt: Date;
  updatedAt: Date;
}

function deriveTags(doc: LibraryMongoDoc): string[] {
  const raw =
    Array.isArray(doc.tags) && doc.tags.length > 0
      ? doc.tags
      : [...(doc.categories ?? []), ...(doc.frameworks ?? []), ...(doc.styling ?? [])];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const tag of raw) {
    const clean = String(tag).trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(clean);
  }
  return out;
}

function serializeLibrary(doc: LibraryMongoDoc): LibraryRecord {
  const docsUrl = doc.docsUrl ?? null;
  return {
    id: doc._id.toString(),
    slug: doc.slug,
    name: doc.name,
    tagline: doc.tagline,
    description: doc.description,
    websiteUrl: doc.websiteUrl,
    normalizedUrl: doc.normalizedUrl,
    docsUrl,
    documentationUrl: docsUrl,
    githubUrl: doc.githubUrl ?? null,
    ogImageUrl: doc.ogImageUrl ?? null,
    twitterImageUrl: doc.twitterImageUrl ?? null,
    logoUrl: doc.logoUrl ?? null,
    coverImageUrl:
      doc.coverImageUrl ??
      resolveCoverImage({
        ogImageUrl: doc.ogImageUrl,
        twitterImageUrl: doc.twitterImageUrl,
        logoUrl: doc.logoUrl,
      }),
    categories: doc.categories ?? [],
    frameworks: doc.frameworks ?? [],
    styling: doc.styling ?? [],
    pricing: doc.pricing ?? "free",
    license: doc.license ?? null,
    features: doc.features ?? [],
    tags: deriveTags(doc),
    verified: doc.verified !== undefined ? Boolean(doc.verified) : true,
    installCommand: doc.installCommand ?? null,
    featured: Boolean(doc.featured),
    status: doc.status ?? "published",
    placementTier: doc.placementTier ?? "standard",
    views: doc.views ?? 0,
    bookmarksCount: doc.bookmarksCount ?? 0,
    popularityScore: doc.popularityScore ?? 0,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

function serializeSubmission(doc: SubmissionMongoDoc): SubmissionRecord {
  return {
    id: doc._id.toString(),
    type: doc.type,
    libraryName: doc.libraryName,
    websiteUrl: doc.websiteUrl,
    normalizedUrl: doc.normalizedUrl,
    targetLibrarySlug: doc.targetLibrarySlug ?? null,
    categories: doc.categories ?? [],
    description: doc.description,
    submitterName: doc.submitterName ?? null,
    submitterEmail: doc.submitterEmail,
    relationship: doc.relationship ?? "community",
    notes: doc.notes ?? null,
    status: doc.status ?? "pending",
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getHomepageDiscoveryData() {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const publishedFilter: Filter<LibraryMongoDoc> = { status: "published" };

  const [underratedDocs, popularDocs, recentDocs, categoryAggregation, totalCount] =
    await Promise.all([
      col
        .find(publishedFilter)
        .sort({ popularityScore: 1, views: 1, createdAt: -1 })
        .limit(6)
        .toArray(),
      col
        .find(publishedFilter)
        .sort({ popularityScore: -1, bookmarksCount: -1, views: -1 })
        .limit(6)
        .toArray(),
      col
        .find(publishedFilter)
        .sort({ createdAt: -1 })
        .limit(6)
        .toArray(),
      col
        .aggregate<{ _id: string; count: number }>([
          { $match: { status: "published" } },
          { $unwind: "$categories" },
          { $group: { _id: "$categories", count: { $sum: 1 } } },
        ])
        .toArray(),
      col.countDocuments(publishedFilter),
    ]);

  const countsMap = new Map(categoryAggregation.map((c) => [c._id, c.count]));
  const categories = CATEGORIES.map((cat) => ({
    ...cat,
    count: countsMap.get(cat.slug) ?? 0,
  }));

  return {
    underrated: underratedDocs.map(serializeLibrary),
    popular: popularDocs.map(serializeLibrary),
    recent: recentDocs.map(serializeLibrary),
    categories,
    totalCount,
  };
}

export async function queryLibraries(params: LibraryQueryParams) {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const filter: Filter<LibraryMongoDoc> = { status: "published" };

  const rawQ = params.q?.trim() ?? "";
  const tokens = rawQ ? rawQ.split(/\s+/).filter(Boolean) : [];

  if (tokens.length > 0) {
    filter.$and = tokens.map((token) => {
      const regex = new RegExp(escapeRegex(token), "i");
      return {
        $or: [
          { name: regex },
          { slug: regex },
          { tagline: regex },
          { description: regex },
          { frameworks: regex },
          { styling: regex },
          { categories: regex },
          { highlights: regex },
          { tags: regex },
        ],
      };
    });
  }

  const tagList = Array.isArray(params.tags)
    ? params.tags
    : typeof params.tags === "string"
      ? params.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

  if (tagList.length > 0) {
    const tagClauses = tagList.map((t) => {
      const rx = new RegExp(escapeRegex(t), "i");
      return {
        $or: [
          { tags: rx },
          { frameworks: rx },
          { styling: rx },
          { categories: rx },
        ],
      };
    });
    filter.$and = [...(filter.$and ?? []), ...tagClauses];
  }

  if (params.category && params.category !== "all") {
    filter.categories = params.category;
  }

  if (params.framework && params.framework !== "all") {
    filter.frameworks = params.framework;
  }

  if (params.styling && params.styling !== "all") {
    filter.styling = params.styling;
  }

  if (
    params.pricing &&
    params.pricing !== "all" &&
    ["free", "freemium", "paid"].includes(params.pricing)
  ) {
    filter.pricing = params.pricing as PricingTier;
  }

  let sortSpec: Sort = { createdAt: -1 };
  if (params.sort === "popular") {
    sortSpec = { popularityScore: -1, bookmarksCount: -1, views: -1, name: 1 };
  } else if (params.sort === "alpha") {
    sortSpec = { name: 1 };
  }

  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(48, Math.max(1, params.limit ?? 24));
  const skip = (page - 1) * limit;

  // When searching with default sort, rank all matching docs by relevance
  if (rawQ && (!params.sort || params.sort === "recent")) {
    const allMatches = await col.find(filter).toArray();
    const qLower = rawQ.toLowerCase();

    const scoreDoc = (doc: LibraryMongoDoc): number => {
      const name = doc.name.toLowerCase();
      const slug = doc.slug.toLowerCase();
      const tagline = (doc.tagline ?? "").toLowerCase();
      const desc = (doc.description ?? "").toLowerCase();
      const tags = [
        ...(doc.frameworks ?? []),
        ...(doc.styling ?? []),
        ...(doc.categories ?? []),
      ]
        .join(" ")
        .toLowerCase();

      let score = 0;
      if (name === qLower || slug === qLower) score += 1000;
      else if (name.startsWith(qLower)) score += 500;
      else if (name.includes(qLower)) score += 250;

      if (tokens.every((t) => name.includes(t.toLowerCase()))) score += 150;
      if (tagline.includes(qLower)) score += 80;
      if (tags.includes(qLower)) score += 60;
      if (desc.includes(qLower)) score += 20;
      return score;
    };

    allMatches.sort((a, b) => {
      const diff = scoreDoc(b) - scoreDoc(a);
      if (diff !== 0) return diff;
      const popDiff = (b.popularityScore ?? 0) - (a.popularityScore ?? 0);
      if (popDiff !== 0) return popDiff;
      return b.createdAt.getTime() - a.createdAt.getTime();
    });

    const total = allMatches.length;
    const paged = allMatches.slice(skip, skip + limit);
    return {
      items: paged.map(serializeLibrary),
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  }

  const [docs, total] = await Promise.all([
    col.find(filter).sort(sortSpec).skip(skip).limit(limit).toArray(),
    col.countDocuments(filter),
  ]);

  return {
    items: docs.map(serializeLibrary),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getAllPublishedSlugs(): Promise<string[]> {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const docs = await col
    .find({ status: "published" }, { projection: { slug: 1 } })
    .toArray();
  return docs.map((d) => d.slug);
}

export async function getLibraryBySlug(
  slug: string
): Promise<LibraryRecord | null> {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const doc = await col.findOne({ slug, status: "published" });
  return doc ? serializeLibrary(doc) : null;
}

export async function getLibraryByIdentifier(
  identifier: string
): Promise<LibraryRecord | null> {
  const trimmed = identifier.trim();
  if (!trimmed) return null;
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const orClauses: Filter<LibraryMongoDoc>[] = [
    { slug: trimmed },
    { slug: trimmed.toLowerCase() },
  ];
  if (ObjectId.isValid(trimmed)) {
    orClauses.push({ _id: new ObjectId(trimmed) });
  }
  const doc = await col.findOne({
    status: "published",
    $or: orClauses,
  });
  return doc ? serializeLibrary(doc) : null;
}

export async function getSimilarLibraries(
  library: LibraryRecord,
  limit = 3
): Promise<LibraryRecord[]> {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const docs = await col
    .find({
      status: "published",
      slug: { $ne: library.slug },
      $or: [
        { categories: { $in: library.categories } },
        { frameworks: { $in: library.frameworks } },
      ],
    })
    .sort({ popularityScore: -1, featured: -1 })
    .limit(limit)
    .toArray();

  return docs.map(serializeLibrary);
}

export async function getLibrariesBySlugs(
  slugs: string[]
): Promise<LibraryRecord[]> {
  if (!slugs.length) return [];
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const docs = await col
    .find({ slug: { $in: slugs.slice(0, 100) }, status: "published" })
    .toArray();
  const bySlug = new Map(docs.map((d) => [d.slug, serializeLibrary(d)]));
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((item): item is LibraryRecord => Boolean(item));
}

export async function incrementLibraryView(slug: string): Promise<void> {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  await col.updateOne(
    { slug, status: "published" },
    {
      $inc: { views: 1, popularityScore: 1 },
    }
  );
}

export async function adjustLibraryBookmarkCount(
  slug: string,
  action: "add" | "remove"
): Promise<void> {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const doc = await col.findOne({ slug, status: "published" });
  if (!doc) return;

  const nextBookmarks = Math.max(
    0,
    (doc.bookmarksCount ?? 0) + (action === "add" ? 1 : -1)
  );
  const nextScore = (doc.views ?? 0) + nextBookmarks * 3;

  await col.updateOne(
    { _id: doc._id },
    {
      $set: {
        bookmarksCount: nextBookmarks,
        popularityScore: nextScore,
      },
    }
  );
}

export async function findDuplicateLibraryByUrl(
  rawUrl: string,
  excludeId?: string
): Promise<{ id: string; slug: string; name: string } | null> {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const normalized = normalizeUrl(rawUrl);
  const filter: Filter<LibraryMongoDoc> = { normalizedUrl: normalized };
  if (excludeId && ObjectId.isValid(excludeId)) {
    filter._id = { $ne: new ObjectId(excludeId) };
  }
  const existing = await col.findOne(filter, {
    projection: { _id: 1, slug: 1, name: 1 },
  });
  if (!existing) return null;
  return {
    id: existing._id.toString(),
    slug: existing.slug,
    name: existing.name,
  };
}

export interface CreateLibraryInput {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  websiteUrl: string;
  docsUrl: string | null;
  githubUrl: string | null;
  ogImageUrl: string | null;
  twitterImageUrl: string | null;
  logoUrl: string | null;
  categories: string[];
  frameworks: string[];
  styling: string[];
  pricing: PricingTier;
  license: string | null;
  features: string[];
  tags?: string[];
  verified?: boolean;
  installCommand?: string | null;
  featured: boolean;
  status: LibraryStatus;
  placementTier: PlacementTier;
}

export async function createLibrary(
  input: CreateLibraryInput
): Promise<LibraryRecord> {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const normalized = normalizeUrl(input.websiteUrl);
  const duplicate = await col.findOne({
    $or: [{ normalizedUrl: normalized }, { slug: input.slug }],
  });

  if (duplicate) {
    if (duplicate.normalizedUrl === normalized) {
      throw new Error(`Duplicate website URL already exists (${duplicate.name})`);
    }
    throw new Error(`Slug "${input.slug}" is already in use`);
  }

  const now = new Date();
  const doc: Omit<LibraryMongoDoc, "_id"> = {
    slug: input.slug,
    name: input.name,
    tagline: input.tagline,
    description: input.description,
    websiteUrl: input.websiteUrl,
    normalizedUrl: normalized,
    docsUrl: input.docsUrl,
    githubUrl: input.githubUrl,
    ogImageUrl: input.ogImageUrl,
    twitterImageUrl: input.twitterImageUrl,
    logoUrl: input.logoUrl,
    coverImageUrl: resolveCoverImage({
      ogImageUrl: input.ogImageUrl,
      twitterImageUrl: input.twitterImageUrl,
      logoUrl: input.logoUrl,
    }),
    categories: input.categories,
    frameworks: input.frameworks,
    styling: input.styling,
    pricing: input.pricing,
    license: input.license,
    features: input.features,
    tags: input.tags ?? [],
    verified: input.verified ?? true,
    installCommand: input.installCommand ?? null,
    featured: input.featured,
    status: input.status,
    placementTier: input.placementTier,
    views: 0,
    bookmarksCount: 0,
    popularityScore: input.featured ? 15 : 0,
    createdAt: now,
    updatedAt: now,
  };

  const result = await col.insertOne(doc as LibraryMongoDoc);
  return serializeLibrary({ ...doc, _id: result.insertedId });
}

export async function listAllLibrariesAdmin(): Promise<LibraryRecord[]> {
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const docs = await col.find({}).sort({ updatedAt: -1 }).toArray();
  return docs.map(serializeLibrary);
}

export async function updateLibraryById(
  id: string,
  patch: Partial<CreateLibraryInput>
): Promise<LibraryRecord | null> {
  if (!ObjectId.isValid(id)) return null;
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const existing = await col.findOne({ _id: new ObjectId(id) });
  if (!existing) return null;

  const nextWebsiteUrl = patch.websiteUrl ?? existing.websiteUrl;
  const nextNormalizedUrl = normalizeUrl(nextWebsiteUrl);

  if (nextNormalizedUrl !== existing.normalizedUrl) {
    const dup = await findDuplicateLibraryByUrl(nextWebsiteUrl, id);
    if (dup) {
      throw new Error(`Duplicate website URL already exists (${dup.name})`);
    }
  }

  const nextOg = patch.ogImageUrl !== undefined ? patch.ogImageUrl : existing.ogImageUrl;
  const nextTw =
    patch.twitterImageUrl !== undefined
      ? patch.twitterImageUrl
      : existing.twitterImageUrl;
  const nextLogo = patch.logoUrl !== undefined ? patch.logoUrl : existing.logoUrl;

  const updateFields: Partial<LibraryMongoDoc> = {
    ...patch,
    websiteUrl: nextWebsiteUrl,
    normalizedUrl: nextNormalizedUrl,
    coverImageUrl: resolveCoverImage({
      ogImageUrl: nextOg,
      twitterImageUrl: nextTw,
      logoUrl: nextLogo,
    }),
    updatedAt: new Date(),
  };

  const result = await col.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: updateFields },
    { returnDocument: "after" }
  );

  return result ? serializeLibrary(result) : null;
}

export async function deleteLibraryById(id: string): Promise<boolean> {
  if (!ObjectId.isValid(id)) return false;
  const col = await getCollection<LibraryMongoDoc>("libraries");
  const res = await col.deleteOne({ _id: new ObjectId(id) });
  return res.deletedCount === 1;
}

export async function createSubmission(input: {
  type: SubmissionType;
  libraryName: string;
  websiteUrl: string;
  targetLibrarySlug: string | null;
  categories: string[];
  description: string;
  submitterName: string | null;
  submitterEmail: string;
  relationship: "creator" | "maintainer" | "community";
  notes: string | null;
}): Promise<SubmissionRecord> {
  const col = await getCollection<SubmissionMongoDoc>("submissions");
  const now = new Date();
  const doc: Omit<SubmissionMongoDoc, "_id"> = {
    ...input,
    normalizedUrl: normalizeUrl(input.websiteUrl),
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };
  const res = await col.insertOne(doc as SubmissionMongoDoc);
  return serializeSubmission({ ...doc, _id: res.insertedId });
}

export async function listSubmissionsAdmin(): Promise<SubmissionRecord[]> {
  const col = await getCollection<SubmissionMongoDoc>("submissions");
  const docs = await col.find({}).sort({ createdAt: -1 }).limit(100).toArray();
  return docs.map(serializeSubmission);
}

export async function updateSubmissionStatus(
  id: string,
  status: SubmissionStatus
): Promise<SubmissionRecord | null> {
  if (!ObjectId.isValid(id)) return null;
  const col = await getCollection<SubmissionMongoDoc>("submissions");
  const updated = await col.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { status, updatedAt: new Date() } },
    { returnDocument: "after" }
  );
  return updated ? serializeSubmission(updated) : null;
}
