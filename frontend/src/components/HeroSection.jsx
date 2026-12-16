import React from "react";
import { MapPin, ArrowDown, Briefcase, FolderKanban } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { profileData } from "../data/mock";
import { useLanguage } from "../context/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();
  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Subtle background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1 space-y-8">
            <div className="space-y-4">
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 px-3 py-1 text-xs font-mono"
              >
                {t("hero.badge")}
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                {profileData.name}
              </h1>
              <p className="text-xl sm:text-2xl text-emerald-400 font-medium font-mono">
                {t("hero.title")}
              </p>
              <div className="flex items-center gap-2 text-zinc-400 text-sm">
                <MapPin size={15} className="text-zinc-500" />
                <span>{profileData.location}</span>
              </div>
            </div>

            <p className="text-zinc-400 text-base leading-relaxed max-w-lg">
              {t("hero.summary")}
            </p>

            {/* Stats */}
            <div className="flex gap-8">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Briefcase size={16} className="text-emerald-400" />
                  <span className="text-2xl font-bold text-white font-mono">
                    {profileData.yearsExperience}+
                  </span>
                </div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">
                  {t("hero.yearsExp")}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FolderKanban size={16} className="text-emerald-400" />
                  <span className="text-2xl font-bold text-white font-mono">
                    {profileData.projectsDelivered}+
                  </span>
                </div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">
                  {t("hero.projects")}
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={() => handleScroll("#experience")}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 h-11 text-sm"
              >
                {t("hero.viewExp")}
              </Button>
              <Button
                variant="outline"
                onClick={() => handleScroll("#contact")}
                className="border-zinc-700 text-zinc-300 hover:bg-white/5 hover:text-white px-6 h-11 text-sm"
              >
                {t("hero.contactMe")}
              </Button>
            </div>
          </div>

          {/* Right - Photo */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-emerald-500/20 via-transparent to-teal-500/20 rounded-2xl blur-sm" />
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem] rounded-2xl overflow-hidden border border-zinc-800">
                <img
                  src={profileData.photo}
                  alt={profileData.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Decorative code snippet */}
              <div className="absolute -bottom-4 -left-4 bg-[#111113] border border-zinc-800 rounded-lg px-4 py-3 shadow-xl">
                <p className="font-mono text-xs text-zinc-500">
                  <span className="text-emerald-400">const</span>{" "}
                  <span className="text-white">role</span> ={" "}
                  <span className="text-amber-400">"Full-Stack .NET Developer"</span>;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          onClick={() => handleScroll("#skills")}
          aria-label={t("hero.scroll")}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-zinc-600 hover:text-emerald-400 transition-colors cursor-pointer"
        >
          <span className="text-xs uppercase tracking-widest">
            {t("hero.scroll")}
          </span>
          <ArrowDown size={16} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
