import React, { useState, useEffect } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const INITIAL_COUNT = 3;
const MAX_EXPANDED_COUNT = 9;

function getProjectImages(project) {
  if (Array.isArray(project?.images) && project.images.length > 0) {
    return project.images;
  }
  return project?.image ? [project.image] : [];
}

function ProjectCard({ project, onOpenPreview }) {
  const images = getProjectImages(project);
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultiple = images.length > 1;
  const currentImage = images[activeIndex] || images[0];

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleSelectDot = (e, index) => {
    e.stopPropagation();
    setActiveIndex(index);
  };

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-dark-card border border-zinc-800/90 hover:border-emerald-500/40 overflow-hidden transition-all">
      <div>
        {/* Project Thumbnail (16:9) — Click to Enlarge */}
        <div
          onClick={() => onOpenPreview(project, activeIndex)}
          className="relative aspect-video w-full overflow-hidden bg-zinc-900 border-b border-zinc-800/80 cursor-pointer"
        >
          {currentImage && (
            <img
              src={currentImage}
              alt={`${project.title}${hasMultiple ? ` - ${activeIndex + 1}` : ''}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          )}

          {/* Hover Enlarge Badge */}
          <div className="pointer-events-none absolute inset-0 bg-zinc-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700 text-xs font-mono text-emerald-300">
              <Maximize2 className="w-3.5 h-3.5" />
              Perbesar
            </span>
          </div>

          {/* Multi-Image Controls */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto sebelumnya"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-zinc-950/80 border border-zinc-700/80 text-zinc-200 hover:text-emerald-300 hover:border-emerald-500/50 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto berikutnya"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-zinc-950/80 border border-zinc-700/80 text-zinc-200 hover:text-emerald-300 hover:border-emerald-500/50 transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <div className="absolute bottom-2.5 inset-x-0 z-10 flex items-center justify-center gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={(e) => handleSelectDot(e, i)}
                    aria-label={`Lihat foto ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === activeIndex
                        ? 'w-4 bg-emerald-400'
                        : 'w-1.5 bg-zinc-400/70 hover:bg-zinc-200'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-5 pb-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono text-emerald-400">
              {project.category}
            </span>
            {hasMultiple && (
              <span className="text-[11px] font-mono text-zinc-500">
                {activeIndex + 1}/{images.length} foto
              </span>
            )}
          </div>

          <h3 className="mt-1.5 text-lg font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors">
            {project.title}
          </h3>

          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      <div className="p-5 pt-4 mt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 text-[11px] font-mono rounded bg-zinc-900 text-zinc-300 border border-zinc-800"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Source Code"
              className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Live Demo"
              className="p-2 rounded-lg text-zinc-400 hover:text-emerald-400 hover:bg-zinc-800 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [previewState, setPreviewState] = useState(null);

  const cappedProjects = PROJECTS.slice(0, MAX_EXPANDED_COUNT);
  const visibleProjects = cappedProjects.slice(0, visibleCount);
  const hasMore = visibleCount < cappedProjects.length;
  const isExpanded = cappedProjects.length > INITIAL_COUNT && !hasMore;

  const previewImages = previewState ? getProjectImages(previewState.project) : [];
  const previewIndex = previewState ? previewState.index : 0;
  const currentPreviewImage = previewImages[previewIndex] || previewImages[0];

  useEffect(() => {
    if (!previewState) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPreviewState(null);
      } else if (e.key === 'ArrowLeft' && previewImages.length > 1) {
        setPreviewState((prev) => ({
          ...prev,
          index: prev.index === 0 ? previewImages.length - 1 : prev.index - 1,
        }));
      } else if (e.key === 'ArrowRight' && previewImages.length > 1) {
        setPreviewState((prev) => ({
          ...prev,
          index: prev.index === previewImages.length - 1 ? 0 : prev.index + 1,
        }));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewState, previewImages.length]);

  const handleOpenPreview = (project, index = 0) => {
    setPreviewState({ project, index });
  };

  const handlePreviewPrev = () => {
    if (previewImages.length <= 1) return;
    setPreviewState((prev) => ({
      ...prev,
      index: prev.index === 0 ? previewImages.length - 1 : prev.index - 1,
    }));
  };

  const handlePreviewNext = () => {
    if (previewImages.length <= 1) return;
    setPreviewState((prev) => ({
      ...prev,
      index: prev.index === previewImages.length - 1 ? 0 : prev.index + 1,
    }));
  };

  return (
    <section id="projects" className="py-20 border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-6">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
            <FolderGit2 className="w-4 h-4" />
            <span>Selected Works</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
            Proyek &amp; Publikasi Pilihan
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Beberapa projek dan publikasi yang pernah dibuat.
          </p>
        </div>

        {/* 3-Column Grid (3 cards initially, up to 9 cards on Load More) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.title || idx}
              project={project}
              onOpenPreview={handleOpenPreview}
            />
          ))}
        </div>

        {/* Load More / Show Less Action */}
        {cappedProjects.length > INITIAL_COUNT && (
          <div className="mt-8 flex items-center justify-center">
            {hasMore ? (
              <button
                type="button"
                onClick={() => setVisibleCount(cappedProjects.length)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm font-mono text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-300 transition-all"
              >
                <span>Load More</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            ) : (
              isExpanded && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(INITIAL_COUNT)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm font-mono text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 transition-all"
                >
                  <span>Show Less</span>
                  <ChevronUp className="w-4 h-4" />
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* Lightbox Modal Preview */}
      {previewState && (
        <div
          onClick={() => setPreviewState(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-dark-card border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPreviewState(null)}
              aria-label="Close Preview"
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-zinc-900/90 border border-zinc-700 text-zinc-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative max-h-[75vh] overflow-auto bg-zinc-950 flex items-center justify-center">
              {currentPreviewImage && (
                <img
                  src={currentPreviewImage}
                  alt={`${previewState.project.title} - ${previewIndex + 1}`}
                  className="w-auto max-h-[75vh] object-contain"
                />
              )}

              {previewImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePreviewPrev}
                    aria-label="Previous Image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-zinc-900/90 border border-zinc-700 text-zinc-200 hover:text-emerald-300"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handlePreviewNext}
                    aria-label="Next Image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-zinc-900/90 border border-zinc-700 text-zinc-200 hover:text-emerald-300"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 border-t border-zinc-800">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-emerald-400">
                  {previewState.project.category}
                </span>
                {previewImages.length > 1 && (
                  <span className="text-xs font-mono text-zinc-400">
                    Gambar {previewIndex + 1} dari {previewImages.length}
                  </span>
                )}
              </div>
              <h3 className="mt-1 text-lg font-bold text-zinc-100">
                {previewState.project.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                {previewState.project.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}