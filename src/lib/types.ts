export type PublishStatus = "draft" | "published";
export type VerificationStatus = "verified" | "pending_verification";
export type ContentPlanStatus = "idea" | "research" | "draft" | "review" | "published";
export type SearchIntent = "Informational" | "Commercial" | "Transactional" | "Local";

export interface SiteSettings {
  id: number;
  companyName: string;
  tagline: string;
  addressLine: string;
  city: string;
  state: string;
  postalCode: string;
  phone: string;
  whatsapp: string;
  email: string;
  businessHours: string;
  serviceAreas: string[];
  aboutSummary: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
  ogDefaultImage: string;
  googleSiteVerification: string;
  bingSiteVerification: string;
  gaMeasurementId: string;
  updatedAt: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  productType: string;
  capacity: string;
  material: string;
  extinguishingAgent: string;
  fireClasses: string[];
  specs: ProductSpec[];
  applicableStandards: string[];
  certificationsNote: string;
  usageInfo: string;
  primaryImage: string;
  galleryImages: string[];
  status: PublishStatus;
  verificationStatus: VerificationStatus;
  seoTitle: string;
  seoDescription: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleReference {
  title: string;
  source: string;
}

export interface PublishingQcChecklist {
  factualAccuracy: boolean;
  standardsVerified: boolean;
  grammarChecked: boolean;
  internalLinksVerified: boolean;
  altTextVerified: boolean;
  seoMetadataValidated: boolean;
  structuredDataReviewed: boolean;
  humanTechnicalReview: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  contentJson: string | null;
  featuredImage: string;
  featuredImageAlt: string;
  categoryId: string | null;
  categoryName: string;
  clusterName: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: SearchIntent;
  tags: string[];
  authorName: string;
  authorRole: string;
  reviewerName: string;
  reviewerRole: string;
  faqs: ArticleFaq[];
  references: ArticleReference[];
  qcChecklist: PublishingQcChecklist;
  seoTitle: string;
  metaDescription: string;
  socialImage: string;
  canonicalUrl: string;
  status: PublishStatus;
  publishedAt: string | null;
  readingTimeMinutes: number;
  createdAt: string;
  updatedAt: string;
}

export interface ContentPlanItem {
  id: string;
  topic: string;
  clusterName: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: SearchIntent;
  categoryName: string;
  status: ContentPlanStatus;
  assignedAuthor: string;
  technicalReviewer: string;
  targetPublishDate: string;
  seoTitle: string;
  metaDescription: string;
  linkedArticleId: string | null;
  linkedProductSlug: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface AnalyticsSummary {
  blogViews: number;
  blogToProductClicks: number;
  blogToQuoteClicks: number;
  productViews: number;
  quoteSubmissions: number;
  topLandingPages: { path: string; count: number }[];
  topBlogToProductPaths: { sourceSlug: string; targetSlug: string; count: number }[];
  recentEvents: {
    id: string;
    eventType: string;
    path: string;
    sourceSlug: string;
    targetSlug: string;
    createdAt: string;
  }[];
}

export interface MediaItem {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  altText: string;
  folder: string;
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  applicableStandards: string[];
  status: PublishStatus;
  verificationNote: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  facilityType: string;
  location: string;
  description: string;
  equipmentSupplied: string;
  imageUrl: string;
  status: PublishStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuingBody: string;
  standardCode: string;
  scope: string;
  documentUrl: string;
  imageUrl: string;
  isStandardReference: boolean;
  status: PublishStatus;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryItem {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  location: string;
  productOrService: string;
  quantity: string;
  message: string;
  sourcePage: string;
  status: "new" | "reviewed" | "quoted" | "archived";
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor";
  createdAt: string;
}
