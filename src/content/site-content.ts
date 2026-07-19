export const locales = ["en", "vi"] as const;

export type Locale = (typeof locales)[number];

export type Localized<T> = Record<Locale, T>;
export type LocalizedText = Localized<string>;
export type LocalizedList = Localized<readonly string[]>;

export type ProjectLinkKind = "live" | "github";

export interface ProjectLink {
  kind: ProjectLinkKind;
  label: string;
  href: string;
}

export type EvidenceAsset = {
  kind: "screenshot" | "diagram" | "test";
  src: string;
  alt: string;
  caption: string;
};

export type DemoAccess = {
  mode: "public" | "guest" | "login";
  note: string;
};

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  problem: string;
  role: string;
  system: string;
  keyDecisions: string[];
  evidence: string[];
  limitations: string;
  nextIteration: string;
  stack: string[];
  links: ProjectLink[];
  confidentiality: string;
  featured: boolean;
  image: string;
  evidenceAssets: EvidenceAsset[];
  demoAccess: DemoAccess;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  dates: string;
  location: string;
  highlights: string[];
}

export interface Capability {
  number: string;
  title: string;
  description: string;
  skills: string[];
}

export interface Experiment {
  title: string;
  category: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
}

type ProjectConfidentiality = "public" | "anonymized" | "private";
type LocalizedProjectLinkKind = "live" | "source";

interface LocalizedProjectLink {
  kind: LocalizedProjectLinkKind;
  label: LocalizedText;
  href: string;
}

interface LocalizedProjectAsset {
  src: string;
  alt: LocalizedText;
}

interface LocalizedEvidenceAsset {
  kind: EvidenceAsset["kind"];
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

interface LocalizedDemoAccess {
  mode: DemoAccess["mode"];
  note: LocalizedText;
}

interface LocalizedProject {
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  status: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  role: LocalizedText;
  system: LocalizedText;
  keyDecisions: LocalizedList;
  evidence: LocalizedList;
  limitations: LocalizedList;
  nextIteration: LocalizedList;
  stack: readonly string[];
  links: readonly LocalizedProjectLink[];
  confidentiality: ProjectConfidentiality;
  confidentialityNote: LocalizedText;
  featured: boolean;
  asset: LocalizedProjectAsset;
  evidenceAssets: readonly LocalizedEvidenceAsset[];
  demoAccess: LocalizedDemoAccess;
}

interface LocalizedExperienceItem {
  organization: string;
  role: LocalizedText;
  dates: LocalizedText;
  location: LocalizedText;
  highlights: LocalizedList;
}

interface LocalizedCapability {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: readonly string[];
}

interface LocalizedExperiment {
  title: string;
  category: LocalizedText;
  summary: LocalizedText;
  stack: readonly string[];
  links: readonly LocalizedProjectLink[];
}

export interface NavigationItem {
  href: string;
  label: string;
}

export interface SiteContent {
  metadata: {
    title: string;
    description: string;
  };
  nav: readonly NavigationItem[];
  utility: {
    skipToContent: string;
    menu: string;
    closeMenu: string;
    switchLanguage: string;
    switchTheme: string;
    lightTheme: string;
    darkTheme: string;
    systemTheme: string;
    backToWork: string;
    openExternal: string;
    sourceCode: string;
    livePrototype: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    cvCta: string;
    visualAlt: string;
  };
  work: {
    eyebrow: string;
    title: string;
    introduction: string;
    viewCaseStudy: string;
    evidenceLabel: string;
  };
  capabilities: {
    eyebrow: string;
    title: string;
    introduction: string;
    items: readonly Capability[];
  };
  journey: {
    eyebrow: string;
    title: string;
    introduction: string;
  };
  experiments: {
    eyebrow: string;
    title: string;
    introduction: string;
    viewExperiment: string;
    items: readonly Experiment[];
  };
  about: {
    eyebrow: string;
    title: string;
    body: readonly string[];
  };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    cvLabel: string;
  };
  projectPage: {
    status: string;
    demoAccess: string;
    problem: string;
    role: string;
    system: string;
    keyDecisions: string;
    evidence: string;
    limitations: string;
    nextIteration: string;
    stack: string;
    confidentiality: string;
    nextProject: string;
    previousProject: string;
    visualEvidence: string;
    evidenceKinds: Record<EvidenceAsset["kind"], string>;
  };
  notFound: {
    title: string;
    body: string;
    action: string;
  };
  footer: {
    statement: string;
    rights: string;
  };
}

export const profile = {
  name: "Le Minh Long",
  role: {
    en: "Applied AI & Operations Product Builder",
    vi: "Nhà phát triển sản phẩm AI ứng dụng và vận hành",
  },
  email: "minhlong.work@gmail.com",
  linkedin: "https://www.linkedin.com/in/le-minh-long-920849235/",
  github: "https://github.com/minhlongwork-ai",
} as const;

const linkLabels = {
  live: {
    en: "Live prototype",
    vi: "Bản thử trực tuyến",
  },
  source: {
    en: "Source code",
    vi: "Mã nguồn",
  },
} satisfies Record<LocalizedProjectLinkKind, LocalizedText>;

const projectCatalog: readonly LocalizedProject[] = [
  {
    slug: "ai-content-generator",
    title: {
      en: "AI Content Generator",
      vi: "AI Content Generator",
    },
    category: {
      en: "Applied AI product",
      vi: "Sản phẩm AI ứng dụng",
    },
    status: {
      en: "Public prototype",
      vi: "Bản thử công khai",
    },
    summary: {
      en: "A full-stack content workflow that turns a brief into structured drafts, quality checks, and audio-ready output.",
      vi: "Quy trình nội dung full-stack biến một bản mô tả thành bản nháp có cấu trúc, bước kiểm tra chất lượng và đầu ra sẵn sàng cho âm thanh.",
    },
    problem: {
      en: "Content teams need speed, but a single prompt rarely produces work that is structured, reviewable, and ready for downstream use.",
      vi: "Đội ngũ nội dung cần tốc độ, nhưng một prompt đơn lẻ hiếm khi tạo ra kết quả có cấu trúc, dễ rà soát và sẵn sàng cho các bước tiếp theo.",
    },
    role: {
      en: "Product definition, interaction design, LLM workflow design, full-stack implementation, and prototype validation.",
      vi: "Xác định sản phẩm, thiết kế tương tác, thiết kế quy trình LLM, phát triển full-stack và kiểm chứng bản thử.",
    },
    system: {
      en: "A React interface and FastAPI service coordinate focused generation skills through a configurable model gateway. The prototype includes quality scoring, text-to-speech, authentication, persistence, and an early payment integration.",
      vi: "Giao diện React và dịch vụ FastAPI điều phối các kỹ năng sinh nội dung chuyên biệt qua một cổng mô hình có thể cấu hình. Bản thử có chấm điểm chất lượng, chuyển văn bản thành giọng nói, xác thực, lưu trữ và tích hợp thanh toán ở giai đoạn đầu.",
    },
    keyDecisions: {
      en: [
        "Separate generation skills by content job so prompts and outputs remain easier to inspect.",
        "Add a quality layer instead of treating the first generated draft as complete.",
        "Keep clear boundaries between the interface, API, data layer, and external AI services.",
      ],
      vi: [
        "Tách kỹ năng sinh nội dung theo từng công việc để prompt và đầu ra dễ kiểm tra hơn.",
        "Bổ sung lớp đánh giá chất lượng thay vì xem bản nháp đầu tiên là kết quả hoàn chỉnh.",
        "Giữ ranh giới rõ ràng giữa giao diện, API, lớp dữ liệu và dịch vụ AI bên ngoài.",
      ],
    },
    evidence: {
      en: [
        "Public source code and a live prototype are available for review.",
        "The implementation includes four focused AI skills, quality scoring, authentication, persistence, text-to-speech, and an early Stripe path.",
      ],
      vi: [
        "Mã nguồn công khai và bản thử trực tuyến sẵn sàng để rà soát.",
        "Hệ thống gồm bốn kỹ năng AI chuyên biệt, chấm điểm chất lượng, xác thực, lưu trữ, chuyển văn bản thành giọng nói và một luồng Stripe ban đầu.",
      ],
    },
    limitations: {
      en: [
        "Current automated checks are mostly diagnostic scripts rather than assertion-based coverage.",
        "The reviewed build has a broad CORS policy, one audio path that assumes localhost, and placeholder marketplace figures.",
      ],
      vi: [
        "Các kiểm tra tự động hiện tại chủ yếu là script chẩn đoán thay vì bộ test có assertion.",
        "Bản build đã rà soát có chính sách CORS rộng, một đường dẫn âm thanh giả định localhost và các chỉ số marketplace dạng placeholder.",
      ],
    },
    nextIteration: {
      en: [
        "Build assertion-based API and workflow tests, then add a small evaluation set for output quality.",
        "Restrict production origins, make asset URLs environment-aware, and replace placeholder marketplace data.",
      ],
      vi: [
        "Xây dựng test API và quy trình có assertion, sau đó bổ sung một tập đánh giá nhỏ cho chất lượng đầu ra.",
        "Giới hạn origin trong production, điều chỉnh URL tài nguyên theo môi trường và thay dữ liệu marketplace placeholder.",
      ],
    },
    stack: ["React", "FastAPI", "TypeScript", "Python", "OpenRouter", "PostgreSQL", "Stripe"],
    links: [
      {
        kind: "live",
        label: linkLabels.live,
        href: "https://ai-content-generator-puce.vercel.app/",
      },
      {
        kind: "source",
        label: linkLabels.source,
        href: "https://github.com/minhlongwork-ai/ai-content-generator",
      },
    ],
    confidentiality: "public",
    confidentialityNote: {
      en: "Public project. Marketplace activity shown in the prototype is sample data, not verified traction.",
      vi: "Dự án công khai. Hoạt động marketplace trong bản thử là dữ liệu mẫu, không phải số liệu tăng trưởng đã xác minh.",
    },
    featured: true,
    asset: {
      src: "/images/projects/ai-content-generator.png",
      alt: {
        en: "AI Content Generator interface showing a structured content workflow",
        vi: "Giao diện AI Content Generator với quy trình nội dung có cấu trúc",
      },
    },
    evidenceAssets: [
      {
        kind: "screenshot",
        src: "/images/projects/ai-content-generator.png",
        alt: {
          en: "AI Content Generator workspace with brief inputs, generation controls, and draft output",
          vi: "Không gian AI Content Generator với đầu vào mô tả, điều khiển sinh nội dung và bản nháp",
        },
        caption: {
          en: "The public prototype keeps the brief, generation controls, and reviewable output in one workspace.",
          vi: "Bản thử công khai đặt mô tả đầu vào, điều khiển sinh nội dung và đầu ra có thể rà soát trong cùng một không gian.",
        },
      },
      {
        kind: "diagram",
        src: "/images/evidence/ai-content-generator-system.svg",
        alt: {
          en: "System diagram connecting the React interface, FastAPI service, AI gateway, data store, and audio output",
          vi: "Sơ đồ hệ thống kết nối giao diện React, dịch vụ FastAPI, cổng AI, kho dữ liệu và đầu ra âm thanh",
        },
        caption: {
          en: "System boundaries keep the interface, API orchestration, model gateway, persistence, and audio path inspectable.",
          vi: "Ranh giới hệ thống giúp giao diện, điều phối API, cổng mô hình, lưu trữ và luồng âm thanh dễ kiểm tra.",
        },
      },
    ],
    demoAccess: {
      mode: "public",
      note: {
        en: "Public prototype. AI generation depends on configured third-party model services; marketplace figures are sample data.",
        vi: "Bản thử công khai. Việc sinh nội dung AI phụ thuộc dịch vụ mô hình bên thứ ba được cấu hình; số liệu marketplace là dữ liệu mẫu.",
      },
    },
  },
  {
    slug: "manufacturing-resource-audit",
    title: {
      en: "Manufacturing Resource Audit",
      vi: "Kiểm kê nguồn lực sản xuất",
    },
    category: {
      en: "Operations data product",
      vi: "Sản phẩm dữ liệu vận hành",
    },
    status: {
      en: "Anonymized guest demo",
      vi: "Demo khách đã ẩn danh",
    },
    summary: {
      en: "An anonymized EcoLedger prototype for turning recurring resource reports into a traceable review and audit workflow.",
      vi: "Bản thử EcoLedger đã ẩn danh, biến báo cáo nguồn lực định kỳ thành quy trình rà soát và kiểm tra có thể truy vết.",
    },
    problem: {
      en: "Recurring manufacturing resource data can arrive across disconnected templates, making validation, ownership, and audit follow-up harder to manage.",
      vi: "Dữ liệu nguồn lực sản xuất định kỳ có thể nằm rời rạc trong nhiều biểu mẫu, khiến việc xác thực, phân công trách nhiệm và theo dõi sau kiểm tra khó quản lý.",
    },
    role: {
      en: "Operational discovery, workflow mapping, product framing, prototype development, and end-to-end test design.",
      vi: "Khảo sát vận hành, lập bản đồ quy trình, định hình sản phẩm, phát triển bản thử và thiết kế kiểm thử end-to-end.",
    },
    system: {
      en: "The prototype organizes reporting periods, submissions, validation states, review actions, and an audit trail into one operational flow. Public materials replace the original organization, people, email addresses, and working data.",
      vi: "Bản thử tổ chức kỳ báo cáo, lần nộp, trạng thái xác thực, thao tác rà soát và lịch sử kiểm tra trong một luồng vận hành. Tài liệu công khai thay thế tổ chức, nhân sự, email và dữ liệu làm việc ban đầu.",
    },
    keyDecisions: {
      en: [
        "Model the review state explicitly so each submission has a clear next action and owner.",
        "Treat validation and audit history as product features, not spreadsheet cleanup after the fact.",
        "Separate public portfolio evidence from any identifying operational data.",
      ],
      vi: [
        "Mô hình hóa trạng thái rà soát rõ ràng để mỗi lần nộp có hành động và người phụ trách tiếp theo.",
        "Xem xác thực và lịch sử kiểm tra là tính năng sản phẩm, không phải bước dọn dữ liệu về sau.",
        "Tách bằng chứng portfolio công khai khỏi mọi dữ liệu vận hành có thể định danh.",
      ],
    },
    evidence: {
      en: [
        "The reviewed local prototype has passing end-to-end coverage for the core reporting journey.",
        "The interface demonstrates submission, validation, review, and history states with anonymized sample data.",
      ],
      vi: [
        "Bản thử local đã rà soát có bộ kiểm thử end-to-end chạy thành công cho hành trình báo cáo cốt lõi.",
        "Giao diện thể hiện các trạng thái nộp, xác thực, rà soát và lịch sử bằng dữ liệu mẫu đã ẩn danh.",
      ],
    },
    limitations: {
      en: [
        "This is an anonymized workflow prototype, not a public claim about an employer's production system.",
        "The current version supports structured review but does not yet include AI-based anomaly detection or document extraction.",
      ],
      vi: [
        "Đây là bản thử quy trình đã ẩn danh, không phải tuyên bố công khai về hệ thống production của một doanh nghiệp.",
        "Phiên bản hiện tại hỗ trợ rà soát có cấu trúc nhưng chưa có phát hiện bất thường bằng AI hoặc trích xuất tài liệu.",
      ],
    },
    nextIteration: {
      en: [
        "Add rule-based anomaly checks first, then compare an explainable AI review layer against them.",
        "Introduce controlled document extraction and reviewer summaries with clear human approval gates.",
      ],
      vi: [
        "Bổ sung kiểm tra bất thường theo quy tắc trước, sau đó so sánh với một lớp rà soát AI có thể giải thích.",
        "Thêm trích xuất tài liệu có kiểm soát và tóm tắt cho người duyệt, với cổng phê duyệt của con người rõ ràng.",
      ],
    },
    stack: ["Power Apps", "Workflow design", "Data validation", "Playwright"],
    links: [
      {
        kind: "live",
        label: linkLabels.live,
        href: "https://ecoledger-kpi-monthly.vercel.app/",
      },
    ],
    confidentiality: "anonymized",
    confidentialityNote: {
      en: "Anonymized case study. Organization names, people, email addresses, and operational data have been replaced.",
      vi: "Case study đã ẩn danh. Tên tổ chức, nhân sự, email và dữ liệu vận hành đã được thay thế.",
    },
    featured: true,
    asset: {
      src: "/images/projects/manufacturing-resource-audit.png",
      alt: {
        en: "Anonymized Manufacturing Resource Audit review interface",
        vi: "Giao diện rà soát Kiểm kê nguồn lực sản xuất đã ẩn danh",
      },
    },
    evidenceAssets: [
      {
        kind: "screenshot",
        src: "/images/projects/manufacturing-resource-audit.png",
        alt: {
          en: "Anonymized EcoLedger dashboard showing reporting and review states",
          vi: "Dashboard EcoLedger đã ẩn danh hiển thị trạng thái báo cáo và rà soát",
        },
        caption: {
          en: "The recruiter demo uses synthetic reporting data to expose submission, validation, review, and audit states.",
          vi: "Demo cho nhà tuyển dụng dùng dữ liệu báo cáo tổng hợp để thể hiện trạng thái nộp, xác thực, rà soát và kiểm tra.",
        },
      },
      {
        kind: "diagram",
        src: "/images/evidence/manufacturing-resource-audit-flow.svg",
        alt: {
          en: "Workflow diagram from reporting period and submission through validation, review, and audit history",
          vi: "Sơ đồ quy trình từ kỳ báo cáo và lần nộp qua xác thực, rà soát đến lịch sử kiểm tra",
        },
        caption: {
          en: "Explicit states and ownership make the recurring reporting path traceable from submission to audit history.",
          vi: "Trạng thái và trách nhiệm rõ ràng giúp truy vết quy trình báo cáo định kỳ từ lần nộp đến lịch sử kiểm tra.",
        },
      },
    ],
    demoAccess: {
      mode: "guest",
      note: {
        en: "Guest demo with synthetic data. Organization names, people, email addresses, and operational records are replaced.",
        vi: "Demo khách dùng dữ liệu tổng hợp. Tên tổ chức, nhân sự, email và hồ sơ vận hành đều đã được thay thế.",
      },
    },
  },
  {
    slug: "student-helper",
    title: {
      en: "Tutor Operations Product",
      vi: "Sản phẩm Vận hành Gia sư",
    },
    category: {
      en: "Tutor operations PWA",
      vi: "PWA vận hành gia sư",
    },
    status: {
      en: "Browser-only guest demo",
      vi: "Demo khách chỉ lưu trên trình duyệt",
    },
    summary: {
      en: "A mobile-first workspace for tutors to manage students, lesson schedules, progress, materials, submissions, tuition, and ICS calendar exports.",
      vi: "Không gian mobile-first giúp gia sư quản lý học viên, lịch dạy, tiến độ, học liệu, bài nộp, học phí và xuất lịch ICS.",
    },
    problem: {
      en: "Independent tutors often coordinate student records, lesson plans, submissions, fees, and calendar changes across messages, notes, and spreadsheets. That fragmentation makes follow-up and payment status harder to trust.",
      vi: "Gia sư độc lập thường điều phối hồ sơ học viên, kế hoạch dạy, bài nộp, học phí và thay đổi lịch qua tin nhắn, ghi chú và bảng tính. Sự rời rạc đó khiến việc theo sát và trạng thái thanh toán kém tin cậy.",
    },
    role: {
      en: "Product architecture, tutor-workflow mapping, interaction design, Next.js implementation, Supabase data modeling, access control, and test review.",
      vi: "Kiến trúc sản phẩm, lập bản đồ quy trình gia sư, thiết kế tương tác, phát triển Next.js, mô hình dữ liệu Supabase, kiểm soát truy cập và rà soát kiểm thử.",
    },
    system: {
      en: "The authenticated product uses Next.js and Supabase for accounts, relational data, and row-level security. Student, schedule, learning, submission, and tuition flows share one operating model, with ICS export for external calendars. The recruiter demo uses synthetic data and browser-only persistence without initializing Supabase.",
      vi: "Sản phẩm có đăng nhập dùng Next.js và Supabase cho tài khoản, dữ liệu quan hệ và bảo mật theo từng hàng. Luồng học viên, lịch dạy, học tập, bài nộp và học phí dùng chung một mô hình vận hành, có xuất ICS cho lịch bên ngoài. Demo cho nhà tuyển dụng dùng dữ liệu tổng hợp và chỉ lưu trên trình duyệt, không khởi tạo Supabase.",
    },
    keyDecisions: {
      en: [
        "Model the tutor's recurring workflow around students and lessons instead of building disconnected feature tabs.",
        "Keep authenticated access rules close to the data with Supabase row-level security.",
        "Isolate the guest demo from cloud services while preserving useful browser-based interaction and reset behavior.",
        "Support ICS export so lesson schedules can move into an external calendar.",
      ],
      vi: [
        "Mô hình hóa quy trình lặp lại của gia sư quanh học viên và buổi học thay vì tạo các tab tính năng rời rạc.",
        "Đặt quy tắc truy cập khi đăng nhập gần lớp dữ liệu bằng bảo mật theo từng hàng của Supabase.",
        "Tách demo khách khỏi dịch vụ cloud nhưng vẫn giữ tương tác hữu ích trên trình duyệt và khả năng đặt lại.",
        "Hỗ trợ xuất ICS để lịch dạy có thể chuyển sang lịch bên ngoài.",
      ],
    },
    evidence: {
      en: [
        "The guest route exposes the working dashboard, schedule, student, learning, and tuition flows with synthetic data.",
        "Demo changes remain in the browser and can be reset; the route does not initialize Supabase or send cloud data requests.",
        "The authenticated root route continues to require sign-in.",
      ],
      vi: [
        "Route khách thể hiện dashboard, lịch dạy, học viên, học tập và học phí đang hoạt động bằng dữ liệu tổng hợp.",
        "Thay đổi trong demo chỉ lưu trên trình duyệt và có thể đặt lại; route không khởi tạo Supabase hoặc gửi yêu cầu dữ liệu lên cloud.",
        "Route gốc có xác thực vẫn yêu cầu đăng nhập.",
      ],
    },
    limitations: {
      en: [
        "The repository remains private, so reviewers can inspect product behavior through the guest demo rather than source access.",
        "Guest changes are intentionally browser-local and do not demonstrate multi-user synchronization.",
        "This product does not currently claim AI functionality.",
      ],
      vi: [
        "Repository vẫn ở chế độ riêng tư nên người xem kiểm tra hành vi sản phẩm qua demo khách thay vì truy cập mã nguồn.",
        "Thay đổi trong demo được chủ ý lưu cục bộ trên trình duyệt và không thể hiện đồng bộ nhiều người dùng.",
        "Sản phẩm hiện không tuyên bố chức năng AI.",
      ],
    },
    nextIteration: {
      en: [
        "Expand end-to-end coverage for tuition state changes, schedule conflicts, ICS export, and reset behavior.",
        "Explore tutor-facing AI assistance only after permissions, source data, review steps, and user controls are explicit.",
      ],
      vi: [
        "Mở rộng kiểm thử end-to-end cho thay đổi trạng thái học phí, xung đột lịch, xuất ICS và hành vi đặt lại.",
        "Chỉ khám phá hỗ trợ AI cho gia sư sau khi quyền truy cập, nguồn dữ liệu, bước rà soát và quyền kiểm soát của người dùng đã rõ ràng.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Row-level security", "Vitest"],
    links: [
      {
        kind: "live",
        label: {
          en: "Open guest demo",
          vi: "Mở demo khách",
        },
        href: "https://student-helper-ochre.vercel.app/demo",
      },
    ],
    confidentiality: "private",
    confidentialityNote: {
      en: "Private source project. The public guest demo uses synthetic student, lesson, submission, and tuition records without personal data.",
      vi: "Dự án mã nguồn riêng tư. Demo khách công khai dùng hồ sơ học viên, buổi học, bài nộp và học phí tổng hợp, không chứa dữ liệu cá nhân.",
    },
    featured: true,
    asset: {
      src: "/images/projects/student-helper.png",
      alt: {
        en: "Tutor Operations Product dashboard with synthetic student and lesson data",
        vi: "Dashboard Sản phẩm Vận hành Gia sư với dữ liệu học viên và buổi học tổng hợp",
      },
    },
    evidenceAssets: [
      {
        kind: "screenshot",
        src: "/images/projects/student-helper.png",
        alt: {
          en: "Tutor operations dashboard summarizing students, lessons, learning progress, and tuition",
          vi: "Dashboard vận hành gia sư tổng hợp học viên, buổi học, tiến độ học tập và học phí",
        },
        caption: {
          en: "The synthetic dashboard gives a tutor one view of the students, lessons, follow-up work, and tuition requiring attention.",
          vi: "Dashboard tổng hợp giúp gia sư xem học viên, buổi học, việc cần theo sát và học phí cần chú ý trong cùng một nơi.",
        },
      },
      {
        kind: "screenshot",
        src: "/images/evidence/student-helper-schedule.png",
        alt: {
          en: "Tutor lesson schedule populated with synthetic classes and calendar controls",
          vi: "Lịch dạy của gia sư với các lớp tổng hợp và điều khiển lịch",
        },
        caption: {
          en: "The schedule connects recurring lessons with student context and supports ICS export to an external calendar.",
          vi: "Lịch kết nối các buổi học định kỳ với ngữ cảnh học viên và hỗ trợ xuất ICS sang lịch bên ngoài.",
        },
      },
      {
        kind: "screenshot",
        src: "/images/evidence/student-helper-finance.png",
        alt: {
          en: "Synthetic tuition records grouped by student and payment state",
          vi: "Hồ sơ học phí tổng hợp được nhóm theo học viên và trạng thái thanh toán",
        },
        caption: {
          en: "Tuition records make due, paid, and follow-up states visible without exposing real student or payment data.",
          vi: "Hồ sơ học phí thể hiện trạng thái đến hạn, đã trả và cần theo sát mà không lộ dữ liệu học viên hoặc thanh toán thật.",
        },
      },
    ],
    demoAccess: {
      mode: "guest",
      note: {
        en: "Guest demo with synthetic data. Changes stay in this browser and can be reset; Supabase is not initialized on the demo route.",
        vi: "Demo khách dùng dữ liệu tổng hợp. Thay đổi chỉ lưu trên trình duyệt này và có thể đặt lại; Supabase không được khởi tạo trên route demo.",
      },
    },
  },
  {
    slug: "gesture-driven-experience",
    title: {
      en: "Gesture-driven 3D Experience",
      vi: "Trải nghiệm 3D điều khiển bằng cử chỉ",
    },
    category: {
      en: "Computer vision experiment",
      vi: "Thử nghiệm thị giác máy tính",
    },
    status: {
      en: "Public browser experiment",
      vi: "Thử nghiệm trình duyệt công khai",
    },
    summary: {
      en: "A browser experiment that maps recognized hand gestures to real-time interactions in a Three.js scene.",
      vi: "Thử nghiệm trên trình duyệt, ánh xạ cử chỉ tay được nhận diện thành tương tác thời gian thực trong không gian Three.js.",
    },
    problem: {
      en: "Camera-based interfaces can feel novel but unclear. The challenge was to connect recognition, feedback, and 3D response into one understandable loop.",
      vi: "Giao diện dùng camera có thể mới lạ nhưng khó hiểu. Thách thức là kết nối nhận diện, phản hồi và phản ứng 3D thành một vòng lặp rõ ràng.",
    },
    role: {
      en: "Interaction concept, gesture mapping, MediaPipe integration, Three.js scene development, and browser deployment.",
      vi: "Xây dựng ý tưởng tương tác, ánh xạ cử chỉ, tích hợp MediaPipe, phát triển không gian Three.js và triển khai trên trình duyệt.",
    },
    system: {
      en: "MediaPipe GestureRecognizer processes camera input in the browser. Recognized gestures are translated into state changes and scene actions rendered with Three.js.",
      vi: "MediaPipe GestureRecognizer xử lý đầu vào camera ngay trên trình duyệt. Cử chỉ được nhận diện sẽ chuyển thành thay đổi trạng thái và hành động trong không gian Three.js.",
    },
    keyDecisions: {
      en: [
        "Use a browser-ready recognition model so the interaction can run without a custom inference service.",
        "Map a small gesture set to distinct scene actions instead of adding ambiguous controls.",
        "Keep the camera, recognition state, and visual response visible as one feedback loop.",
      ],
      vi: [
        "Dùng mô hình nhận diện sẵn sàng cho trình duyệt để tương tác không phụ thuộc dịch vụ inference tùy chỉnh.",
        "Ánh xạ một tập cử chỉ nhỏ vào các hành động khác biệt thay vì thêm điều khiển mơ hồ.",
        "Giữ camera, trạng thái nhận diện và phản hồi hình ảnh trong cùng một vòng lặp.",
      ],
    },
    evidence: {
      en: [
        "Public source code shows the MediaPipe GestureRecognizer and Three.js integration.",
        "A live browser deployment allows the camera permission and gesture interaction to be tested directly.",
      ],
      vi: [
        "Mã nguồn công khai thể hiện tích hợp MediaPipe GestureRecognizer và Three.js.",
        "Bản triển khai trực tuyến cho phép kiểm tra trực tiếp quyền camera và tương tác cử chỉ.",
      ],
    },
    limitations: {
      en: [
        "Recognition depends on camera access, lighting, device performance, and browser support.",
        "The project integrates a prebuilt recognizer and does not claim custom model training.",
      ],
      vi: [
        "Khả năng nhận diện phụ thuộc vào quyền camera, ánh sáng, hiệu năng thiết bị và mức hỗ trợ của trình duyệt.",
        "Dự án tích hợp bộ nhận diện có sẵn và không tuyên bố huấn luyện mô hình tùy chỉnh.",
      ],
    },
    nextIteration: {
      en: [
        "Add guided calibration, clearer permission recovery, and an explicit fallback interaction.",
        "Measure latency across mobile devices and tune rendering quality against recognition stability.",
      ],
      vi: [
        "Bổ sung hiệu chỉnh có hướng dẫn, khôi phục quyền rõ ràng hơn và một cơ chế tương tác thay thế.",
        "Đo độ trễ trên thiết bị di động và cân bằng chất lượng render với độ ổn định nhận diện.",
      ],
    },
    stack: ["MediaPipe", "Three.js", "JavaScript", "WebGL", "Browser APIs"],
    links: [
      {
        kind: "live",
        label: linkLabels.live,
        href: "https://gesture-driven-3d-experience.vercel.app/",
      },
      {
        kind: "source",
        label: linkLabels.source,
        href: "https://github.com/minhlongwork-ai/gesture-driven-3d-experience",
      },
    ],
    confidentiality: "public",
    confidentialityNote: {
      en: "Public experiment. It uses a prebuilt MediaPipe recognition model and does not include custom model training.",
      vi: "Thử nghiệm công khai. Dự án dùng mô hình nhận diện MediaPipe có sẵn và không bao gồm huấn luyện mô hình tùy chỉnh.",
    },
    featured: true,
    asset: {
      src: "/images/projects/gesture-driven-experience.png",
      alt: {
        en: "Gesture-driven Three.js scene responding to a camera input",
        vi: "Không gian Three.js điều khiển bằng cử chỉ phản hồi với đầu vào camera",
      },
    },
    evidenceAssets: [
      {
        kind: "screenshot",
        src: "/images/projects/gesture-driven-experience.png",
        alt: {
          en: "Browser camera view and Three.js scene responding to a recognized hand gesture",
          vi: "Khung camera trình duyệt và không gian Three.js phản hồi với cử chỉ tay được nhận diện",
        },
        caption: {
          en: "The public browser build keeps camera input, recognition feedback, and the 3D response in one visible interaction loop.",
          vi: "Bản build trình duyệt công khai đặt đầu vào camera, phản hồi nhận diện và phản ứng 3D trong cùng một vòng lặp tương tác dễ quan sát.",
        },
      },
      {
        kind: "diagram",
        src: "/images/evidence/gesture-driven-system.svg",
        alt: {
          en: "Client-side flow diagram from camera input through MediaPipe gesture recognition to Three.js scene actions",
          vi: "Sơ đồ luồng phía trình duyệt từ đầu vào camera qua nhận diện cử chỉ MediaPipe đến hành động trong Three.js",
        },
        caption: {
          en: "Camera frames stay client-side while recognition state is mapped to a small set of explicit Three.js actions.",
          vi: "Khung hình camera được xử lý phía trình duyệt, còn trạng thái nhận diện được ánh xạ vào một tập hành động Three.js rõ ràng.",
        },
      },
    ],
    demoAccess: {
      mode: "public",
      note: {
        en: "Public experiment. Camera permission, compatible browser support, lighting, and device performance affect the experience.",
        vi: "Thử nghiệm công khai. Trải nghiệm phụ thuộc quyền camera, mức hỗ trợ của trình duyệt, ánh sáng và hiệu năng thiết bị.",
      },
    },
  },
] as const;

const experienceCatalog: readonly LocalizedExperienceItem[] = [
  {
    organization: "Hanoi University of Science and Technology",
    role: {
      en: "Environmental Engineering Technology",
      vi: "Công nghệ Kỹ thuật Môi trường",
    },
    dates: {
      en: "2021-2025",
      vi: "2021-2025",
    },
    location: {
      en: "Hanoi, Vietnam",
      vi: "Hà Nội, Việt Nam",
    },
    highlights: {
      en: [
        "Built a foundation in systems thinking across resources, processes, and environmental performance.",
        "Connected an engineering education with a growing focus on software and operational products.",
      ],
      vi: [
        "Xây dựng nền tảng tư duy hệ thống về nguồn lực, quy trình và hiệu quả môi trường.",
        "Kết nối nền tảng kỹ thuật với hướng phát triển phần mềm và sản phẩm vận hành.",
      ],
    },
  },
  {
    organization: "TIF Institute",
    role: {
      en: "HR Manager",
      vi: "Quản lý Nhân sự",
    },
    dates: {
      en: "Apr 2024-Mar 2025",
      vi: "04/2024-03/2025",
    },
    location: {
      en: "Vietnam",
      vi: "Việt Nam",
    },
    highlights: {
      en: [
        "Worked with people operations in an education environment.",
        "Developed practical experience coordinating day-to-day processes across a team.",
      ],
      vi: [
        "Làm việc với hoạt động nhân sự trong môi trường giáo dục.",
        "Tích lũy kinh nghiệm thực tế trong việc điều phối quy trình hàng ngày giữa các thành viên.",
      ],
    },
  },
  {
    organization: "LIAM Education system",
    role: {
      en: "Operational Specialist",
      vi: "Chuyên viên Vận hành",
    },
    dates: {
      en: "May 2025-Apr 2026",
      vi: "05/2025-04/2026",
    },
    location: {
      en: "Vietnam",
      vi: "Việt Nam",
    },
    highlights: {
      en: [
        "Supported operational workflows for education content and production.",
        "Worked across execution, coordination, and delivery quality in recurring production cycles.",
      ],
      vi: [
        "Hỗ trợ quy trình vận hành cho nội dung giáo dục và sản xuất.",
        "Phối hợp thực thi, điều phối và chất lượng bàn giao trong các chu kỳ sản xuất định kỳ.",
      ],
    },
  },
  {
    organization: "LIAM English · LIAM Education system",
    role: {
      en: "Production Specialist",
      vi: "Chuyên viên Sản xuất",
    },
    dates: {
      en: "May 2025-Mar 2026",
      vi: "05/2025-03/2026",
    },
    location: {
      en: "Vietnam",
      vi: "Việt Nam",
    },
    highlights: {
      en: [
        "Worked within the same LIAM Education system on recurring English-content production.",
        "Coordinated production tasks and handoffs while keeping delivery requirements visible.",
      ],
      vi: [
        "Làm việc trong cùng hệ thống LIAM Education ở mảng sản xuất nội dung tiếng Anh định kỳ.",
        "Điều phối đầu việc và bàn giao sản xuất, đồng thời duy trì yêu cầu bàn giao rõ ràng.",
      ],
    },
  },
  {
    organization: "Toyota Motor Vietnam",
    role: {
      en: "Intern",
      vi: "Thực tập sinh",
    },
    dates: {
      en: "May 2026-Present",
      vi: "05/2026-Hiện tại",
    },
    location: {
      en: "Vietnam",
      vi: "Việt Nam",
    },
    highlights: {
      en: [
        "Current internship in an automotive manufacturing environment.",
        "Developing a closer view of disciplined production systems and operational reliability.",
      ],
      vi: [
        "Đang thực tập trong môi trường sản xuất ô tô.",
        "Tiếp cận gần hơn với hệ thống sản xuất có kỷ luật và độ tin cậy vận hành.",
      ],
    },
  },
] as const;

const capabilityCatalog: readonly LocalizedCapability[] = [
  {
    number: "01",
    title: {
      en: "Applied AI systems",
      vi: "Hệ thống AI ứng dụng",
    },
    description: {
      en: "Shape LLM and computer vision capabilities into focused workflows with inspectable outputs, checks, and human control.",
      vi: "Chuyển năng lực LLM và thị giác máy tính thành quy trình tập trung, có đầu ra dễ kiểm tra, có lớp rà soát và quyền kiểm soát của con người.",
    },
    skills: ["LLM workflows", "Prompt systems", "Quality checks", "Computer vision"],
  },
  {
    number: "02",
    title: {
      en: "Operations product design",
      vi: "Thiết kế sản phẩm vận hành",
    },
    description: {
      en: "Map real processes, ownership, exceptions, and audit needs before translating them into a usable product flow.",
      vi: "Làm rõ quy trình thực tế, trách nhiệm, ngoại lệ và nhu cầu kiểm tra trước khi chuyển thành luồng sản phẩm dễ sử dụng.",
    },
    skills: ["Workflow mapping", "Data validation", "Audit trails", "Product framing"],
  },
  {
    number: "03",
    title: {
      en: "Full-stack delivery",
      vi: "Phát triển full-stack",
    },
    description: {
      en: "Build connected interfaces, APIs, data models, authentication, and deployment paths that make a prototype testable end to end.",
      vi: "Xây dựng giao diện, API, mô hình dữ liệu, xác thực và luồng triển khai kết nối, giúp bản thử có thể kiểm chứng end-to-end.",
    },
    skills: ["Next.js", "React", "FastAPI", "Supabase"],
  },
  {
    number: "04",
    title: {
      en: "Validation and iteration",
      vi: "Kiểm chứng và lặp cải tiến",
    },
    description: {
      en: "Use transparent limitations, automated tests, and observable behavior to decide what should be hardened next.",
      vi: "Dùng giới hạn minh bạch, test tự động và hành vi có thể quan sát để quyết định phần nào cần được hoàn thiện tiếp.",
    },
    skills: ["Playwright", "Test review", "Risk framing", "Iteration planning"],
  },
] as const;

const experimentCatalog: readonly LocalizedExperiment[] = [
  {
    title: "Telegram Worker",
    category: {
      en: "Automation",
      vi: "Tự động hóa",
    },
    summary: {
      en: "A small scheduled worker for reliable Telegram automation outside an always-on application server.",
      vi: "Worker theo lịch nhỏ gọn cho tự động hóa Telegram mà không cần máy chủ ứng dụng luôn bật.",
    },
    stack: ["Cloudflare Workers", "Telegram API", "Cron"],
    links: [
      {
        kind: "source",
        label: linkLabels.source,
        href: "https://github.com/minhlongwork-ai/telegram-cron-worker",
      },
    ],
  },
  {
    title: "Romantic Birthday",
    category: {
      en: "Interactive web",
      vi: "Web tương tác",
    },
    summary: {
      en: "A personal web experience exploring pacing, animation, and emotionally directed interaction design.",
      vi: "Trải nghiệm web cá nhân khám phá nhịp điệu, chuyển động và thiết kế tương tác theo cảm xúc.",
    },
    stack: ["React", "Animation", "Responsive design"],
    links: [
      {
        kind: "live",
        label: linkLabels.live,
        href: "https://romantic-birthday-app.vercel.app/",
      },
      {
        kind: "source",
        label: linkLabels.source,
        href: "https://github.com/minhlongwork-ai/romantic-birthday-app",
      },
    ],
  },
  {
    title: "AR Prototypes",
    category: {
      en: "Spatial interaction",
      vi: "Tương tác không gian",
    },
    summary: {
      en: "A grouped set of early augmented reality studies focused on camera input, spatial feedback, and lightweight browser experiences.",
      vi: "Nhóm thử nghiệm thực tế tăng cường ban đầu, tập trung vào đầu vào camera, phản hồi không gian và trải nghiệm trình duyệt gọn nhẹ.",
    },
    stack: ["WebAR", "Three.js", "Browser APIs"],
    links: [],
  },
] as const;

function localizeLink(link: LocalizedProjectLink, locale: Locale): ProjectLink {
  return {
    kind: link.kind === "source" ? "github" : "live",
    label: link.label[locale],
    href: link.href,
  };
}

function localizeProject(project: LocalizedProject, locale: Locale): Project {
  return {
    slug: project.slug,
    title: project.title[locale],
    category: project.category[locale],
    status: project.status[locale],
    summary: project.summary[locale],
    problem: project.problem[locale],
    role: project.role[locale],
    system: project.system[locale],
    keyDecisions: [...project.keyDecisions[locale]],
    evidence: [...project.evidence[locale]],
    limitations: project.limitations[locale].join(" "),
    nextIteration: project.nextIteration[locale].join(" "),
    stack: [...project.stack],
    links: project.links.map((link) => localizeLink(link, locale)),
    confidentiality: project.confidentialityNote[locale],
    featured: project.featured,
    image: project.asset.src,
    evidenceAssets: project.evidenceAssets.map((asset) => ({
      kind: asset.kind,
      src: asset.src,
      alt: asset.alt[locale],
      caption: asset.caption[locale],
    })),
    demoAccess: {
      mode: project.demoAccess.mode,
      note: project.demoAccess.note[locale],
    },
  };
}

function localizeExperience(
  item: LocalizedExperienceItem,
  locale: Locale,
): ExperienceItem {
  return {
    organization: item.organization,
    role: item.role[locale],
    dates: item.dates[locale],
    location: item.location[locale],
    highlights: [...item.highlights[locale]],
  };
}

function localizeCapability(
  item: LocalizedCapability,
  locale: Locale,
): Capability {
  return {
    number: item.number,
    title: item.title[locale],
    description: item.description[locale],
    skills: [...item.skills],
  };
}

function localizeExperiment(
  item: LocalizedExperiment,
  locale: Locale,
): Experiment {
  return {
    title: item.title,
    category: item.category[locale],
    summary: item.summary[locale],
    stack: [...item.stack],
    links: item.links.map((link) => localizeLink(link, locale)),
  };
}

export const projectSlugs = projectCatalog.map((project) => project.slug);

export const projects: Record<Locale, Project[]> = {
  en: projectCatalog.map((project) => localizeProject(project, "en")),
  vi: projectCatalog.map((project) => localizeProject(project, "vi")),
};

export const experiences: Record<Locale, ExperienceItem[]> = {
  en: experienceCatalog.map((item) => localizeExperience(item, "en")),
  vi: experienceCatalog.map((item) => localizeExperience(item, "vi")),
};

export const capabilities: Record<Locale, Capability[]> = {
  en: capabilityCatalog.map((item) => localizeCapability(item, "en")),
  vi: capabilityCatalog.map((item) => localizeCapability(item, "vi")),
};

export const experiments: Record<Locale, Experiment[]> = {
  en: experimentCatalog.map((item) => localizeExperiment(item, "en")),
  vi: experimentCatalog.map((item) => localizeExperiment(item, "vi")),
};

export const siteContent: Record<Locale, SiteContent> = {
  en: {
    metadata: {
      title: "Le Minh Long | Applied AI & Operations Product Builder",
      description: "Portfolio of Le Minh Long, building practical AI products, automation workflows, and reliable full-stack systems for real operations.",
    },
    nav: [
      { href: "#work", label: "Work" },
      { href: "#capabilities", label: "Capabilities" },
      { href: "#journey", label: "Journey" },
      { href: "#about", label: "About" },
      { href: "#contact", label: "Contact" },
    ],
    utility: {
      skipToContent: "Skip to content",
      menu: "Open menu",
      closeMenu: "Close menu",
      switchLanguage: "Switch language",
      switchTheme: "Switch theme",
      lightTheme: "Light",
      darkTheme: "Dark",
      systemTheme: "System",
      backToWork: "Back to selected work",
      openExternal: "Opens in a new tab",
      sourceCode: "Source code",
      livePrototype: "Live prototype",
    },
    hero: {
      eyebrow: "Applied AI & Operations",
      title: "Building practical systems for real operations.",
      description: "I turn operational problems into AI products, automation workflows, and reliable full-stack systems.",
      primaryCta: "View work",
      secondaryCta: "Contact",
      cvCta: "Download CV (EN)",
      visualAlt: "A montage of product interfaces built by Le Minh Long",
    },
    work: {
      eyebrow: "Selected work",
      title: "Products shaped around the real workflow.",
      introduction: "Four projects across applied AI, operational data, full-stack delivery, and computer vision. Each case study separates what works today from what should come next.",
      viewCaseStudy: "View work",
      evidenceLabel: "Evidence",
    },
    capabilities: {
      eyebrow: "Capabilities",
      title: "From operational ambiguity to testable product behavior.",
      introduction: "I work across discovery, system design, implementation, and validation, with the product outcome kept in view throughout.",
      items: capabilities.en,
    },
    journey: {
      eyebrow: "Career journey",
      title: "An operations foundation, extended through software and AI.",
      introduction: "My path connects engineering education, people operations, education production, and manufacturing exposure with hands-on product building.",
    },
    experiments: {
      eyebrow: "Experiments",
      title: "Small builds for testing unfamiliar interactions.",
      introduction: "Focused prototypes that explore automation, motion, and spatial interfaces without inflating them into larger product claims.",
      viewExperiment: "Explore",
      items: experiments.en,
    },
    about: {
      eyebrow: "About",
      title: "I am most useful where operations, product thinking, and implementation meet.",
      body: [
        "My background began outside a conventional software path. Engineering study and operating roles taught me to look for constraints, handoffs, ownership, and the points where work becomes unreliable.",
        "Today I use that perspective to build applied AI and full-stack products. I care about clear system boundaries, honest evidence, and workflows that remain understandable after the demo.",
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Looking for someone who can connect the workflow to the build?",
      body: "I am open to AI Automation, AI Solutions, AI Business Analyst, and AI Product Engineer opportunities.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      cvLabel: "Download CV",
    },
    projectPage: {
      status: "Status",
      demoAccess: "Demo access",
      problem: "Problem",
      role: "Role",
      system: "System",
      keyDecisions: "Key decisions",
      evidence: "Evidence",
      limitations: "Limitations",
      nextIteration: "Next iteration",
      stack: "Stack",
      confidentiality: "Disclosure",
      nextProject: "Next project",
      previousProject: "Previous project",
      visualEvidence: "Visual evidence",
      evidenceKinds: {
        screenshot: "Screenshot",
        diagram: "System diagram",
        test: "Test evidence",
      },
    },
    notFound: {
      title: "This page is outside the current system.",
      body: "The route may have changed, or the case study is not available in this language.",
      action: "Return home",
    },
    footer: {
      statement: "Applied AI, operational clarity, reliable delivery.",
      rights: "Built and documented by Le Minh Long.",
    },
  },
  vi: {
    metadata: {
      title: "Lê Minh Long | Sản phẩm AI ứng dụng và vận hành",
      description: "Portfolio của Lê Minh Long, xây dựng sản phẩm AI thực tiễn, quy trình tự động và hệ thống full-stack đáng tin cậy cho bài toán vận hành.",
    },
    nav: [
      { href: "#work", label: "Dự án" },
      { href: "#capabilities", label: "Năng lực" },
      { href: "#journey", label: "Hành trình" },
      { href: "#about", label: "Giới thiệu" },
      { href: "#contact", label: "Liên hệ" },
    ],
    utility: {
      skipToContent: "Bỏ qua để đến nội dung",
      menu: "Mở menu",
      closeMenu: "Đóng menu",
      switchLanguage: "Chuyển ngôn ngữ",
      switchTheme: "Chuyển giao diện",
      lightTheme: "Sáng",
      darkTheme: "Tối",
      systemTheme: "Hệ thống",
      backToWork: "Quay lại dự án tiêu biểu",
      openExternal: "Mở trong tab mới",
      sourceCode: "Mã nguồn",
      livePrototype: "Bản thử trực tuyến",
    },
    hero: {
      eyebrow: "AI ứng dụng & Vận hành",
      title: "Xây hệ thống thực tiễn cho vận hành thực tế.",
      description: "Tôi biến bài toán vận hành thành sản phẩm AI, quy trình tự động và hệ thống full-stack đáng tin cậy.",
      primaryCta: "Xem dự án",
      secondaryCta: "Liên hệ",
      cvCta: "Tải CV (VI)",
      visualAlt: "Tổng hợp giao diện sản phẩm do Lê Minh Long xây dựng",
    },
    work: {
      eyebrow: "Dự án tiêu biểu",
      title: "Sản phẩm được tạo quanh quy trình thực tế.",
      introduction: "Bốn dự án về AI ứng dụng, dữ liệu vận hành, phát triển full-stack và thị giác máy tính. Mỗi case study phân biệt rõ phần đang hoạt động và phần cần làm tiếp.",
      viewCaseStudy: "Xem dự án",
      evidenceLabel: "Bằng chứng",
    },
    capabilities: {
      eyebrow: "Năng lực",
      title: "Từ sự mơ hồ trong vận hành đến hành vi sản phẩm có thể kiểm chứng.",
      introduction: "Tôi làm việc xuyên suốt từ khám phá, thiết kế hệ thống, phát triển đến kiểm chứng, luôn giữ mục tiêu sản phẩm trong tầm nhìn.",
      items: capabilities.vi,
    },
    journey: {
      eyebrow: "Hành trình nghề nghiệp",
      title: "Nền tảng vận hành được mở rộng bằng phần mềm và AI.",
      introduction: "Hành trình của tôi kết nối nền tảng kỹ thuật, vận hành nhân sự, sản xuất giáo dục và tiếp xúc môi trường sản xuất với việc trực tiếp xây sản phẩm.",
    },
    experiments: {
      eyebrow: "Thử nghiệm",
      title: "Những bản build nhỏ để thử cách tương tác mới.",
      introduction: "Các bản thử tập trung vào tự động hóa, chuyển động và giao diện không gian, không phóng đại thành tuyên bố sản phẩm lớn hơn thực tế.",
      viewExperiment: "Khám phá",
      items: experiments.vi,
    },
    about: {
      eyebrow: "Giới thiệu",
      title: "Tôi tạo nhiều giá trị nhất tại giao điểm của vận hành, tư duy sản phẩm và phát triển.",
      body: [
        "Tôi không bắt đầu từ con đường phần mềm truyền thống. Nền tảng kỹ thuật và các vai trò vận hành dạy tôi nhìn vào ràng buộc, điểm bàn giao, trách nhiệm và những nơi công việc trở nên kém tin cậy.",
        "Hiện tại, tôi dùng góc nhìn đó để xây sản phẩm AI ứng dụng và full-stack. Tôi quan tâm đến ranh giới hệ thống rõ ràng, bằng chứng trung thực và quy trình vẫn dễ hiểu sau bản demo.",
      ],
    },
    contact: {
      eyebrow: "Liên hệ",
      title: "Bạn đang tìm người có thể nối quy trình với sản phẩm?",
      body: "Tôi sẵn sàng cho cơ hội AI Automation, AI Solutions, AI Business Analyst và AI Product Engineer.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      cvLabel: "Tải CV",
    },
    projectPage: {
      status: "Trạng thái",
      demoAccess: "Quyền truy cập demo",
      problem: "Bài toán",
      role: "Vai trò",
      system: "Hệ thống",
      keyDecisions: "Quyết định chính",
      evidence: "Bằng chứng",
      limitations: "Giới hạn",
      nextIteration: "Vòng phát triển tiếp theo",
      stack: "Công nghệ",
      confidentiality: "Công khai thông tin",
      nextProject: "Dự án tiếp theo",
      previousProject: "Dự án trước",
      visualEvidence: "Bằng chứng trực quan",
      evidenceKinds: {
        screenshot: "Ảnh chụp giao diện",
        diagram: "Sơ đồ hệ thống",
        test: "Bằng chứng kiểm thử",
      },
    },
    notFound: {
      title: "Trang này nằm ngoài hệ thống hiện tại.",
      body: "Đường dẫn có thể đã thay đổi hoặc case study chưa có trong ngôn ngữ này.",
      action: "Về trang chủ",
    },
    footer: {
      statement: "AI ứng dụng, vận hành rõ ràng, triển khai đáng tin cậy.",
      rights: "Xây dựng và biên soạn bởi Lê Minh Long.",
    },
  },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  return projects[locale].find((project) => project.slug === slug);
}

export function getProjectAlternates(
  slug: string,
): Record<Locale, Project | undefined> {
  return {
    en: getProject("en", slug),
    vi: getProject("vi", slug),
  };
}

export function getLocalized<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}
