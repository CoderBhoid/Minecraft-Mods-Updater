import React from 'react';
import {
  Search, ShieldCheck, Download, HardDrive, Layers, FolderOpen,
  Sparkles, HelpCircle
} from 'lucide-react';
import { Button } from './Button';

interface LandingPageProps {
  onSelectFolder?: () => void;
  onOpenProfiles?: () => void;
  onBrowseFiles?: () => void;
}

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Select Version & Loader',
    description:
      'Pick your target Minecraft release or snapshot and choose Fabric, NeoForge, Forge, or Quilt in the sidebar.',
  },
  {
    step: '02',
    title: 'Drop JARs or Link Folder',
    description:
      'Drag and drop your .jar files or connect .minecraft/mods. SHA-1 hashes are computed locally in your browser.',
  },
  {
    step: '03',
    title: 'Resolve & Sync Updates',
    description:
      'Add any missing required libraries in one click, then export a ZIP bundle or sync directly to disk.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'How do I update Minecraft mods with this tool?',
    answer:
      'Drag and drop your .jar mod files or link your .minecraft/mods folder. The updater computes SHA-1 checksums locally, detects outdated mods via the Modrinth API, flags missing dependencies, and lets you download or sync updates in one click.',
  },
  {
    question: 'Does MC Mod Updater upload my personal mod files?',
    answer:
      'No. All file hashing, ZIP extraction, and packaging run 100% client-side inside your browser. Only cryptographic SHA-1 hashes and search queries are sent to public mod APIs.',
  },
  {
    question: 'Which Minecraft mod loaders are supported?',
    answer:
      'Minecraft Mods Updater supports Fabric, NeoForge, Forge, and Quilt across all Minecraft release and snapshot versions.',
  },
  {
    question: 'How does missing dependency resolution work?',
    answer:
      'After scanning your mods, the two-phase dependency graph checks required and incompatible libraries against every mod already in your pack and lets you add missing dependencies with one click.',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onSelectFolder,
  onOpenProfiles,
  onBrowseFiles,
}) => {
  return (
    <div className="flex-1 flex flex-col justify-center px-6 py-12 max-w-6xl mx-auto w-full animate-in fade-in duration-700 space-y-14">
      {/* Hero Welcome Banner */}
      <section aria-labelledby="hero-heading" className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-400 font-mono mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#1bd96a]" />
          <span>Next-Gen Minecraft Mod Maintenance</span>
        </div>
        <h1
          id="hero-heading"
          className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug"
        >
          Keep Your Modpacks <span className="text-[#1bd96a] [text-shadow:_0_0_20px_rgb(27_217_106_/_40%)]">Updated</span> &amp; Clean
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Drop your mods folder or individual <code>.jar</code> files to batch update mods across Modrinth &amp; CurseForge, resolve missing dependencies, and download everything in one click.
        </p>

        {/* Quick CTAs on Landing */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {onBrowseFiles && (
            <Button
              variant="primary"
              className="w-auto px-6 py-3 text-xs"
              onClick={onBrowseFiles}
              icon={<FolderOpen className="w-4 h-4" />}
            >
              Select JAR Files
            </Button>
          )}

          {onSelectFolder && (
            <Button
              variant="outline"
              className="w-auto px-5 py-3 text-xs border-zinc-800 hover:border-[#1bd96a]"
              onClick={onSelectFolder}
              icon={<HardDrive className="w-4 h-4 text-[#1bd96a]" />}
            >
              Link Mods Folder
            </Button>
          )}

          {onOpenProfiles && (
            <Button
              variant="secondary"
              className="w-auto px-5 py-3 text-xs"
              onClick={onOpenProfiles}
              icon={<Layers className="w-4 h-4 text-purple-400" />}
            >
              Modpack Profiles
            </Button>
          )}
        </div>
      </section>

      {/* Feature Grid */}
      <section aria-labelledby="features-heading" className="space-y-4">
        <h2 id="features-heading" className="sr-only">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full text-left">
          <article className="space-y-3.5 p-6 rounded-2xl bg-zinc-900/20 border border-zinc-800/60 hover:border-[#1bd96a]/40 transition-all duration-300 group backdrop-blur-sm">
            <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800 group-hover:border-[#1bd96a]/50 transition-colors shadow-inner">
              <Search className="w-6 h-6 text-[#1bd96a]" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-[#1bd96a] transition-colors">
              Smart Dual-Source Scanning
            </h3>
            <p className="text-zinc-400 leading-relaxed text-xs">
              Combines client-side SHA-1 hash verification with smart name matching across Modrinth API v2 and CurseForge.
            </p>
          </article>

          <article className="space-y-3.5 p-6 rounded-2xl bg-zinc-900/20 border border-zinc-800/60 hover:border-[#1bd96a]/40 transition-all duration-300 group backdrop-blur-sm">
            <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800 group-hover:border-[#1bd96a]/50 transition-colors shadow-inner">
              <ShieldCheck className="w-6 h-6 text-[#1bd96a]" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-[#1bd96a] transition-colors">
              Dependency Resolver
            </h3>
            <p className="text-zinc-400 leading-relaxed text-xs">
              Automatically maps and warns about missing library requirements before you launch the game, with one-click resolution.
            </p>
          </article>

          <article className="space-y-3.5 p-6 rounded-2xl bg-zinc-900/20 border border-zinc-800/60 hover:border-[#1bd96a]/40 transition-all duration-300 group md:col-span-2 lg:col-span-1 backdrop-blur-sm">
            <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800 group-hover:border-[#1bd96a]/50 transition-colors shadow-inner">
              <Download className="w-6 h-6 text-[#1bd96a]" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-[#1bd96a] transition-colors">
              Bulk Bundles &amp; Direct Sync
            </h3>
            <p className="text-zinc-400 leading-relaxed text-xs">
              Download your entire updated modpack as a zipped archive, or sync directly to disk with the File System Access API.
            </p>
          </article>
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-it-works-heading" className="space-y-5">
        <div className="text-center space-y-1">
          <h2 id="how-it-works-heading" className="text-lg font-bold text-white tracking-tight">
            How Batch Mod Updating Works
          </h2>
          <p className="text-xs text-zinc-400">
            Update Fabric, NeoForge, Forge, and Quilt modpacks in three private, client-side steps.
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <li
              key={item.step}
              className="p-5 rounded-2xl bg-zinc-900/20 border border-zinc-800/60 space-y-2"
            >
              <span className="inline-block text-[11px] font-mono font-bold text-[#1bd96a]">
                STEP {item.step}
              </span>
              <h3 className="text-sm font-bold text-white">{item.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ Section matching FAQPage JSON-LD */}
      <section aria-labelledby="faq-heading" className="space-y-5">
        <div className="flex items-center justify-center gap-2 text-center">
          <HelpCircle className="w-4 h-4 text-[#1bd96a]" />
          <h2 id="faq-heading" className="text-lg font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.question}
              className="p-5 rounded-2xl bg-zinc-900/20 border border-zinc-800/60 space-y-2"
            >
              <h3 className="text-xs font-bold text-white">{item.question}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
