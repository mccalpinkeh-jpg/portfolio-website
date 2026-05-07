import {
  ArrowDownToLine,
  Award,
  BriefcaseBusiness,
  ChevronDown,
  Mail,
  Maximize2,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  ZoomIn,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import {
  awards,
  contact,
  heroProfile,
  projects,
  siteNav,
  skills,
} from "./data/projects";
import type { Project, ProjectGalleryImage, ProjectVideo } from "./data/projects";

const downloadLinks = [
  {
    href: "/files/zheng-xuandong-resume.pdf",
    label: "下载简历 PDF",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-surface text-ink">
      <header className="print-hide sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a className="text-sm font-bold tracking-wide text-ink" href="#home">
            {heroProfile.name}
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {siteNav.map((item) => (
              <a
                className="text-sm font-medium text-steel transition hover:text-ink"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </div>
          <DownloadLink className="hidden md:flex" href={downloadLinks[0].href} label={downloadLinks[0].label} />
          <button
            aria-label="打开导航"
            className="inline-flex h-10 w-10 items-center justify-center border border-line md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-line bg-white px-5 py-4 md:hidden">
            <div className="mx-auto grid max-w-6xl gap-3">
              {siteNav.map((item) => (
                <a
                  className="py-2 text-sm font-medium text-steel"
                  href={item.href}
                  key={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 grid gap-2">
                {downloadLinks.map((item) => (
                  <DownloadLink
                    className="inline-flex"
                    href={item.href}
                    key={item.href}
                    label={item.label}
                    mobile
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="border-b border-line bg-white" id="home">
          <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-20">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 border border-line bg-surface px-3 py-2 text-xs font-semibold text-steel">
                <BriefcaseBusiness size={14} />
                {heroProfile.name}
              </div>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight text-ink md:text-6xl">
                {heroProfile.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-steel md:text-lg">
                {heroProfile.summary}
              </p>
              <div className="print-hide mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-graphite"
                  href="#projects"
                >
                  查看项目
                </a>
                {downloadLinks.map((item) => (
                  <DownloadLink
                    className="inline-flex"
                    hero
                    href={item.href}
                    key={item.href}
                    label={item.label}
                  />
                ))}
              </div>
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {heroProfile.highlights.map((item) => (
                  <div className="border-l-2 border-signal bg-surface px-4 py-3" key={item.value}>
                    <div className="text-xl font-bold text-ink">{item.value}</div>
                    <div className="mt-1 text-xs font-medium text-steel">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-4 top-6 hidden h-24 w-2 bg-signal md:block" />
              <img
                alt="机械与机器人项目展示"
                className="aspect-[4/3] w-full rounded-lg border border-line object-cover shadow-panel"
                src="/images/rubik/newcover.jpg"
              />
            </div>
          </div>
        </section>

        <section className="section bg-white print-section" id="about">
          <SectionHeading
            eyebrow="About"
            title="个人简介"
            text="西南交通大学机械设计制造及其自动化专业 2026 届本科生，求职方向聚焦机械结构工程师、机器人机械结构设计与机电系统集成。项目经历覆盖康复外骨骼伺服驱动仿真、魔方复原机器人结构样机、四旋翼无人机平台搭建与循迹小车调试。"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="border border-line bg-surface p-5">
              <p className="text-xs font-semibold text-steel">学校与专业</p>
              <p className="mt-2 font-bold text-ink">西南交通大学 / 机械设计制造及其自动化</p>
            </div>
            <div className="border border-line bg-surface p-5">
              <p className="text-xs font-semibold text-steel">求职方向</p>
              <p className="mt-2 font-bold text-ink">机械结构设计 / 机器人结构设计 / 机电系统集成</p>
            </div>
            <div className="border border-line bg-surface p-5">
              <p className="text-xs font-semibold text-steel">项目主线</p>
              <p className="mt-2 font-bold text-ink">结构样机、伺服仿真、平台搭建与工程调试</p>
            </div>
          </div>
        </section>

        <section className="section print-section" id="projects">
          <SectionHeading
            eyebrow="Projects"
            title="项目展示"
            text="按核心项目与能力成长线组织，首页卡片用于快速了解项目定位、职责和结果，项目详情页集中展示成果图片、演示视频和技术说明。"
          />
          <div className="mt-10 grid gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                onOpen={() => setSelectedProject(project)}
                project={project}
              />
            ))}
          </div>
        </section>

        <section className="section bg-white print-section" id="skills">
          <SectionHeading
            eyebrow="Capabilities"
            title="专业能力"
            text="围绕机械结构设计、机器人系统集成、伺服驱动仿真与工程实现能力展开"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <article
                className="rounded-lg border border-line bg-surface p-5 shadow-sm"
                key={skill.title}
              >
                <div className="mb-4 h-1.5 w-12 bg-signal" />
                <h3 className="text-lg font-bold text-ink">{skill.title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-7 text-steel">
                  {skill.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span
                      className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-steel"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section print-section" id="awards">
          <SectionHeading
            eyebrow="Education & Awards"
            title="教育背景与荣誉奖项"
            text="以机械设计制造及其自动化专业学习为基础，结合机器人竞赛、奖学金和项目成果支撑工程实践背景。"
          />
          <div className="mt-10 border border-line bg-white p-5">
            <p className="text-xs font-semibold text-steel">教育背景</p>
            <h3 className="mt-2 font-bold text-ink">西南交通大学｜机械设计制造及其自动化｜2026 届本科</h3>
            <p className="mt-2 text-sm leading-6 text-steel">
              方向聚焦机械结构设计、机器人系统集成、伺服驱动仿真与工程实现。
            </p>
          </div>
          <div className="mt-10 grid gap-4">
            {awards.map((item) => (
              <div
                className="flex flex-col gap-4 border border-line bg-white p-5 md:flex-row md:items-center md:justify-between"
                key={item.title}
              >
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-surface text-signal">
                    <Award size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-steel">{item.description}</p>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-semibold text-steel">{item.year}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-line bg-ink px-5 py-16 text-white print-section print-contact" id="contact">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-signal">Contact</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">联系我</h2>
              <p className="mt-5 max-w-xl leading-8 text-white/72">
                欢迎沟通机械结构工程师、机器人结构工程师、智能硬件结构工程师和机电系统集成相关岗位机会。
              </p>
            </div>
            <div className="grid gap-3">
              <ContactLink href={`mailto:${contact.email}`} icon={<Mail size={18} />} text={contact.email} />
              <ContactLink href={`tel:${contact.phone}`} icon={<Phone size={18} />} text={contact.phone} />
              <div className="flex items-center gap-3 border border-white/16 px-4 py-3 text-sm text-white/86">
                <MapPin size={18} />
                <span>{contact.location}</span>
              </div>
              <div className="print-hide grid gap-2 pt-2 sm:grid-cols-3">
                {downloadLinks.map((item) => (
                  <DownloadLink
                    contact
                    href={item.href}
                    key={item.href}
                    label={item.label}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {selectedProject && (
        <ProjectModal
          onClose={() => setSelectedProject(null)}
          project={selectedProject}
        />
      )}
    </div>
  );
}

function ProjectCard({ onOpen, project }: { onOpen: () => void; project: Project }) {
  const imageFitClass =
    project.id === "exoskeleton-servo" ? "object-contain bg-surface" : "object-cover";

  return (
    <article
      className={`project-card ${
        project.featured ? "project-card-featured" : "project-card-secondary"
      } grid overflow-hidden rounded-lg border border-line bg-white shadow-panel ${
        project.featured ? "md:grid-cols-[0.68fr_1.32fr]" : "md:grid-cols-[0.58fr_1.42fr]"
      }`}
    >
      <ImageWithFallback
        alt={project.title}
        className={`h-40 w-full ${imageFitClass} md:h-52`}
        src={project.coverImage}
      />
      <div className="p-5 md:p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-steel">
          <span>{project.type}</span>
          <span className="h-1 w-1 rounded-full bg-signal" />
          <span>{project.period}</span>
          <span className="border border-line px-2 py-1 text-ink">
            {project.featured ? "核心项目" : "补充项目"}
          </span>
        </div>
        <h3 className="mt-4 text-xl font-bold text-ink md:text-2xl">{project.title}</h3>
        <p className="mt-3 font-medium leading-7 text-ink">{project.summary}</p>
        <p className="mt-3 leading-7 text-steel">{project.cardDescription}</p>
        <div className="mt-4 border-l-2 border-signal bg-surface px-4 py-3">
          <p className="text-xs font-semibold text-steel">我的职责</p>
          <p className="mt-2 text-sm leading-6 text-steel">{project.role}</p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div className="border border-line bg-surface p-3" key={metric.label}>
              <div className="text-lg font-bold text-ink">{metric.value}</div>
              <div className="mt-1 text-xs text-steel">{metric.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tool) => (
            <span
              className="border border-line px-3 py-1 text-xs font-medium text-steel"
              key={tool}
            >
              {tool}
            </span>
          ))}
        </div>
        <div className="print-only">
          <PrintProjectDetails project={project} />
        </div>
        <button
          className="print-hide mt-5 inline-flex items-center gap-2 border border-ink px-4 py-2 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
          onClick={onOpen}
          type="button"
        >
          <Maximize2 size={16} />
          查看项目详情
        </button>
      </div>
    </article>
  );
}

function PrintProjectDetails({ project }: { project: Project }) {
  if (!project.featured) {
    return null;
  }

  return (
    <div className="print-project-details">
      {!!project.keyResults.length && (
        <section className="print-block">
          <h4>核心成果</h4>
          <div className="print-result-grid">
            {project.keyResults.slice(0, 4).map((card) => (
              <article key={card.title}>
                <h5>{card.title}</h5>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {!!project.keyImages.length && (
        <section className="print-block">
          <h4>关键图片</h4>
          <div className="print-image-grid">
            {project.keyImages.map((image) => (
              <figure key={image.src}>
                <img alt={image.caption} src={image.src} />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-signal">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">{title}</h2>
      <p className="mt-4 leading-8 text-steel">{text}</p>
    </div>
  );
}

function ProjectModal({
  onClose,
  project,
}: {
  onClose: () => void;
  project: Project;
}) {
  const [previewImage, setPreviewImage] = useState<ProjectGalleryImage | null>(null);

  return (
    <div
      aria-modal="true"
      className="print-hide fixed inset-0 z-[80] flex items-center justify-center bg-ink/72 px-3 py-4 md:px-4 md:py-6"
      role="dialog"
    >
      <div className="flex max-h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-lg border border-line bg-white shadow-panel">
        <div className="flex flex-shrink-0 items-start justify-between gap-4 border-b border-line bg-white p-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-steel">
              <span>{project.type}</span>
              <span className="h-1 w-1 rounded-full bg-signal" />
              <span>{project.period}</span>
              <span className="border border-line px-2 py-1 text-ink">
                {project.featured ? "核心项目" : "补充项目"}
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold leading-tight text-ink">
              {project.title}
            </h3>
          </div>
          <button
            aria-label="关闭项目详情"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-ink transition hover:border-ink"
            onClick={onClose}
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto">
          <ProjectOverview project={project} onPreview={setPreviewImage} />
          <KeyResults project={project} />
          <ProjectVideos
            moreVideos={project.moreVideos}
            poster={project.videoPoster}
            primaryVideos={project.primaryVideos}
          />
          <ProjectGallery
            images={project.keyImages}
            moreImages={project.moreImages}
            onPreview={setPreviewImage}
          />
          <ProjectExplanation project={project} />
        </div>
      </div>

      {previewImage && (
        <ImagePreview
          image={previewImage}
          onClose={() => setPreviewImage(null)}
        />
      )}
    </div>
  );
}

function ProjectOverview({
  onPreview,
  project,
}: {
  onPreview: (image: ProjectGalleryImage) => void;
  project: Project;
}) {
  const imageFitClass =
    project.id === "exoskeleton-servo" ? "object-contain bg-surface" : "object-cover";

  return (
    <section className="p-5 md:p-6">
      <SectionLabel title="项目概览" />
      <div className="mt-4 grid gap-5 md:grid-cols-[0.95fr_1.05fr]">
        <figure>
          <button
            className="group relative block w-full overflow-hidden rounded-lg bg-surface text-left"
            onClick={() => onPreview({ src: project.coverImage, caption: "项目封面图" })}
            type="button"
          >
            <ImageWithFallback
              alt={project.title}
              className={`h-64 w-full rounded-lg border border-line ${imageFitClass} shadow-sm md:h-[340px]`}
              src={project.coverImage}
            />
            <ZoomButton />
          </button>
          <figcaption className="mt-3 text-sm leading-6 text-steel">项目封面图</figcaption>
        </figure>
        <ProjectCoreCard project={project} />
      </div>
    </section>
  );
}

function SectionLabel({ title }: { title: string }) {
  return <h4 className="text-base font-bold text-ink">{title}</h4>;
}

function ProjectCoreCard({ project }: { project: Project }) {
  return (
    <aside className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-widest text-signal">Project Overview</p>
      <h4 className="mt-3 text-xl font-bold leading-tight text-ink">{project.title}</h4>
      <div className="mt-5 grid gap-4">
        <SummaryField label="项目定位" value={project.summary} />
        <SummaryField label="我的职责" value={project.role} />
      </div>
      <div className="mt-5">
        <p className="text-xs font-semibold text-steel">技术关键词</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((keyword) => (
            <span
              className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-steel"
              key={keyword}
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-5">
        <p className="text-xs font-semibold text-steel">项目成果</p>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-steel">
          {project.results.map((outcome) => (
            <li className="flex gap-2" key={outcome}>
              <ShieldCheck className="mt-1 shrink-0 text-signal" size={15} />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function SummaryField({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l-2 border-signal bg-surface px-4 py-3">
      <p className="text-xs font-semibold text-steel">{label}</p>
      <p className="mt-2 text-sm leading-6 text-steel">{value}</p>
    </div>
  );
}

function KeyResults({ project }: { project: Project }) {
  if (!project.keyResults.length) {
    return null;
  }

  return (
    <section className="print-hide border-t border-line px-5 py-5 md:px-6">
      <SectionLabel title="核心成果" />
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {project.keyResults.slice(0, 4).map((card) => (
          <article className="rounded-lg border border-line bg-surface p-4 shadow-sm" key={card.title}>
            <h5 className="font-bold text-ink">{card.title}</h5>
            <p className="mt-2 text-sm leading-6 text-steel">{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectVideos({
  moreVideos,
  poster,
  primaryVideos,
}: {
  moreVideos: ProjectVideo[];
  poster: string;
  primaryVideos: ProjectVideo[];
}) {
  const [expanded, setExpanded] = useState(false);
  const visibleVideos = [...primaryVideos, ...(expanded ? moreVideos : [])];

  if (!visibleVideos.length) {
    return null;
  }

  return (
    <section className="border-t border-line px-5 py-5 md:px-6">
      <SectionLabel title="演示视频" />
      <div className="mt-4 grid max-w-5xl gap-4 md:grid-cols-2">
        {visibleVideos.map((video) => (
          <VideoCard key={video.src} poster={poster} video={video} />
        ))}
      </div>
      {!!moreVideos.length && (
        <ToggleButton
          expanded={expanded}
          labelClosed="更多视频"
          labelOpen="收起视频"
          onClick={() => setExpanded((value) => !value)}
        />
      )}
    </section>
  );
}

function ProjectGallery({
  images,
  moreImages,
  onPreview,
}: {
  images: ProjectGalleryImage[];
  moreImages: ProjectGalleryImage[];
  onPreview: (image: ProjectGalleryImage) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const visibleImages = [...images, ...(expanded ? moreImages : [])];

  if (!visibleImages.length) {
    return null;
  }

  return (
    <section className="border-t border-line px-5 py-5 md:px-6">
      <SectionLabel title="关键图片" />
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleImages.map((image) => (
          <figure className="rounded-lg border border-line bg-white p-3 shadow-sm" key={image.src}>
            <button
              className="group relative block w-full overflow-hidden rounded-lg bg-surface text-left"
              onClick={() => onPreview(image)}
              type="button"
            >
              <ImageWithFallback
                alt={image.caption}
                className="h-44 w-full rounded-lg bg-surface object-contain md:h-52"
                src={image.src}
              />
              <ZoomButton />
            </button>
            <figcaption className="pt-3 text-sm leading-6 text-steel">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      {!!moreImages.length && (
        <ToggleButton
          expanded={expanded}
          labelClosed="查看更多图片"
          labelOpen="收起图片"
          onClick={() => setExpanded((value) => !value)}
        />
      )}
    </section>
  );
}

function ProjectExplanation({ project }: { project: Project }) {
  const showOnlyCustomSections = project.id === "exoskeleton-servo";

  return (
    <section className="border-t border-line px-5 py-5 md:px-6">
      <SectionLabel title="技术说明" />
      {!showOnlyCustomSections && (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <DetailBlock title="项目背景" items={[project.technicalDetails.background]} />
          <DetailBlock title="结构方案" items={[project.technicalDetails.solution]} />
          <DetailBlock title="设计亮点" items={project.technicalDetails.highlights} />
          <DetailBlock title="调试过程" items={[project.technicalDetails.debugging]} />
        </div>
      )}
      {!!project.technicalDetails.sections?.length && (
        <div className="mt-4 grid gap-4">
          {project.technicalDetails.sections.map((section) => (
            <TechnicalSection key={section.title} section={section} />
          ))}
        </div>
      )}
    </section>
  );
}
function ToggleButton({
  expanded,
  labelClosed,
  labelOpen,
  onClick,
}: {
  expanded: boolean;
  labelClosed: string;
  labelOpen: string;
  onClick: () => void;
}) {
  return (
    <button
      className="print-hide mt-4 inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-ink"
      onClick={onClick}
      type="button"
    >
      <ChevronDown className={expanded ? "rotate-180 transition" : "transition"} size={16} />
      {expanded ? labelOpen : labelClosed}
    </button>
  );
}

function VideoCard({
  poster,
  video,
}: {
  poster: string;
  video: ProjectVideo;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <article className="max-w-3xl overflow-hidden rounded-lg border border-line bg-white shadow-sm">
      {hasError ? (
        <div className="flex h-48 items-center justify-center bg-surface px-4 text-center text-sm text-steel md:h-64">
          视频文件暂不可用
        </div>
      ) : (
        <video
          className="h-48 w-full bg-ink object-contain md:h-64"
          controls
          muted
          onError={() => setHasError(true)}
          playsInline
          poster={poster}
          preload="metadata"
        >
          <source src={video.src} type="video/mp4" />
          视频文件暂不可用
        </video>
      )}
      <div className="border-t border-line bg-surface px-4 py-3">
        <h5 className="font-semibold text-ink">{video.title}</h5>
        <p className="mt-1 text-sm leading-6 text-steel">{video.description}</p>
      </div>
    </article>
  );
}

function ImagePreview({ image, onClose }: { image: ProjectGalleryImage; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/82 px-4 py-6"
      onClick={onClose}
    >
      <figure className="max-h-[90vh] max-w-5xl" onClick={(event) => event.stopPropagation()}>
        <button
          aria-label="关闭图片预览"
          className="mb-3 ml-auto flex h-10 w-10 items-center justify-center border border-white/20 bg-white text-ink"
          onClick={onClose}
          type="button"
        >
          <X size={20} />
        </button>
        <ImageWithFallback
          alt={image.caption}
          className="max-h-[78vh] w-full rounded-lg object-contain shadow-panel"
          src={image.src}
        />
        <figcaption className="mt-3 text-center text-sm text-white/86">
          {image.caption}
        </figcaption>
      </figure>
    </div>
  );
}

function ImageWithFallback({
  alt,
  className,
  src,
}: {
  alt: string;
  className: string;
  src: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`flex items-center justify-center bg-surface px-4 text-center text-sm text-steel ${className}`}>
        图片文件暂不可用
      </div>
    );
  }

  return (
    <img
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      src={src}
    />
  );
}

function ZoomButton() {
  return (
    <span className="print-hide absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow-sm transition group-hover:opacity-100">
      <ZoomIn size={17} />
    </span>
  );
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <h4 className="text-sm font-bold text-ink">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-steel">
        {items.map((item) => (
          <li className="flex gap-2" key={item}>
            <ShieldCheck className="mt-1 shrink-0 text-signal" size={15} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TechnicalSection({
  section,
}: {
  section: NonNullable<Project["technicalDetails"]["sections"]>[number];
}) {
  return (
    <article className="rounded-lg border border-line bg-surface p-4">
      <h4 className="text-sm font-bold text-ink">{section.title}</h4>
      <div className="mt-3 space-y-3 text-sm leading-7 text-steel">
        {section.items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
      {!!section.images?.length && (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {section.images.map((image) => (
            <figure className="rounded-lg border border-line bg-white p-3 shadow-sm" key={image.src}>
              <ImageWithFallback
                alt={image.caption}
                className="h-40 w-full rounded-lg bg-surface object-contain md:h-48"
                src={image.src}
              />
              <figcaption className="pt-3 text-sm leading-6 text-steel">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}

function ContactLink({
  href,
  icon,
  text,
}: {
  href: string;
  icon: ReactNode;
  text: string;
}) {
  return (
    <a
      className="flex items-center gap-3 border border-white/16 px-4 py-3 text-sm text-white/86 transition hover:border-white/50 hover:text-white"
      href={href}
    >
      {icon}
      <span>{text}</span>
    </a>
  );
}

function DownloadLink({
  className,
  contact = false,
  hero = false,
  href,
  label,
  mobile = false,
}: {
  className?: string;
  contact?: boolean;
  hero?: boolean;
  href: string;
  label: string;
  mobile?: boolean;
}) {
  const baseClass = [
    "items-center justify-center gap-2 text-sm font-semibold",
    className,
    contact
      ? "border border-white/16 px-4 py-3 text-white/86 transition hover:border-white/50 hover:text-white"
      : mobile
      ? "bg-ink px-4 py-3 text-white"
      : hero
        ? "border border-line bg-white px-5 py-3 text-ink transition hover:border-ink"
        : "border border-ink px-4 py-2 transition hover:bg-ink hover:text-white",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={baseClass} download href={href}>
      <ArrowDownToLine size={16} />
      {label}
    </a>
  );
}

export default App;

