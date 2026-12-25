import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import {
  Shield,
  Code2,
  Database,
  Cloud,
  TestTube,
  Settings,
  Layers,
  MapPin,
  Mail,
  Linkedin,
  Github,
  ArrowUpRight,
  GraduationCap,
  Award,
  Brain,
  Smartphone,
  ChevronDown,
  ChevronUp,
  Globe,
  Building2,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import {
  profileData,
  certifications,
  education,
  experience,
} from "../data/content";

/* ── skill category icons ── */
const skillIcons = {
  "Languages & Frameworks": Code2,
  "Backend & APIs": Layers,
  "Authentication & Security": Shield,
  Databases: Database,
  "Cloud & DevOps": Cloud,
  "Testing & Performance": TestTube,
  "Tools & Methodologies": Settings,
  Additional: Settings,
  "AI & Development": Brain,
};

/* ── certification icons ── */
const certIcons = {
  Cloud: Cloud,
  Brain: Brain,
  Smartphone: Smartphone,
  Code2: Code2,
};

const levelBarWidth = {
  "Native or Bilingual": "100%",
  "Full Professional": "85%",
  "Professional Working": "70%",
};

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
// Web3Forms access keys are public/client-side by design; can be overridden via env var.
const WEB3FORMS_ACCESS_KEY = (
  process.env.REACT_APP_WEB3FORMS_ACCESS_KEY || "6ff195a2-7fa3-4699-8434-ab97173fa068"
).trim();
const CONTACT_LIMITS = { nameMin: 2, nameMax: 80, messageMin: 10, messageMax: 2000 };
const CONTACT_REQUEST_TIMEOUT_MS = 12000;
const EMPTY_CONTACT_FORM = { name: "", message: "", botcheck: false };
const DISALLOWED_NAME_CHARS = /[\u0000-\u001f\u007f]/;
const DISALLOWED_MESSAGE_CHARS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

const validateContactForm = ({ name, message }) => {
  const errors = {};
  if (
    name.length < CONTACT_LIMITS.nameMin ||
    name.length > CONTACT_LIMITS.nameMax ||
    DISALLOWED_NAME_CHARS.test(name)
  ) {
    errors.name = "contact.validationName";
  }
  if (
    message.length < CONTACT_LIMITS.messageMin ||
    message.length > CONTACT_LIMITS.messageMax ||
    DISALLOWED_MESSAGE_CHARS.test(message)
  ) {
    errors.message = "contact.validationMessage";
  }
  return errors;
};


/* ============================
   SKILLS SECTION
   ============================ */
const SkillsSection = () => {
  const { t } = useLanguage();
  return (
  <section id="skills" className="pt-6 pb-4 bg-[#0c0c0e]">
    <div className="max-w-6xl mx-auto px-6">
      <SectionHeading
        label={t("skills.label")}
        title={t("skills.title")}
        subtitle={t("skills.subtitle")}
      />
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Object.entries(profileData.skills).map(([category, items]) => {
          const Icon = skillIcons[category] || Code2;
          const translatedCategory = t(`skillCategories.${category}`) || category;
          return (
            <Card
              key={category}
              className="bg-[#111113] border-zinc-800/60 hover:border-emerald-500/20 transition-colors duration-300 group"
            >
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors duration-300">
                    <Icon size={17} className="text-emerald-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">
                    {translatedCategory}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="border-zinc-800 text-zinc-400 bg-zinc-900/50 text-xs font-normal hover:border-emerald-500/30 hover:text-emerald-300 transition-colors duration-200 cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  </section>
  );
};

/* ============================
   EXPERIENCE SECTION
   ============================ */
const MONTH_INDEX = {
  January: 0, February: 1, March: 2, April: 3, May: 4, June: 5,
  July: 6, August: 7, September: 8, October: 9, November: 10, December: 11,
};

const toMonthIndex = ({ year, month }) => year * 12 + (MONTH_INDEX[month] ?? 0);

const isPresent = (end) => end === "present";

const formatMonthYear = ({ month, year }, t) =>
  `${t(`months.${month}`)} ${year}`;

const translatePeriod = (period, t) => {
  if (!period || !period.start || !period.end) return "";
  const endLabel = isPresent(period.end)
    ? t("present")
    : formatMonthYear(period.end, t);
  return `${formatMonthYear(period.start, t)} - ${endLabel}`;
};

const calcDuration = (period, t, now = new Date()) => {
  if (!period || !period.start || !period.end) return "";
  const startIndex = toMonthIndex(period.start);
  const endIndex = isPresent(period.end)
    ? now.getFullYear() * 12 + now.getMonth()
    : toMonthIndex(period.end);
  let months = endIndex - startIndex;
  if (months < 1) months = 1;
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  const d = (key) => t(`duration.${key}`);
  if (yrs === 0) return `${mos} ${mos !== 1 ? d("mons") : d("mon")}`;
  if (mos === 0) return `${yrs} ${yrs !== 1 ? d("yrs") : d("yr")}`;
  return `${yrs} ${yrs !== 1 ? d("yrs") : d("yr")} ${mos} ${mos !== 1 ? d("mons") : d("mon")}`;
};

const mergePeriods = (periods) => {
  const valid = periods.filter((period) => period && period.start && period.end);
  if (!valid.length) return null;
  const start = valid.reduce((earliest, period) =>
    toMonthIndex(period.start) <= toMonthIndex(earliest.start)
      ? period
      : earliest
  ).start;
  const end = valid.some((period) => isPresent(period.end))
    ? "present"
    : valid.reduce((latest, period) =>
        toMonthIndex(period.end) >= toMonthIndex(latest.end) ? period : latest
      ).end;
  return { start, end };
};

const ExperienceSection = () => {
  const [expanded, setExpanded] = useState({});
  const { t, lang } = useLanguage();

  const toggle = (idx) =>
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const translateLocation = (location) => {
    const tLoc = t(`locations.${location}`);
    return tLoc.startsWith("locations.") ? location : tLoc;
  };

  const groupedExperience = [];
  experience(lang).forEach((exp, idx) => {
    const lastGroup = groupedExperience[groupedExperience.length - 1];
    if (lastGroup && lastGroup.company === exp.company) {
      lastGroup.roles.push({ exp, idx });
    } else {
      groupedExperience.push({ company: exp.company, roles: [{ exp, idx }] });
    }
  });

  const renderRoleDetails = (exp, idx) => {
    const projectText = exp.project;
    const achievements = exp.achievements;

    return (
      <>
        {/* Project description */}
        {projectText && (
          <p className="mt-3 text-zinc-400 text-sm leading-relaxed border-l-2 border-emerald-500/30 pl-3">
            {projectText}
          </p>
        )}

        {/* Expandable achievements */}
        <button
          onClick={() => toggle(idx)}
          className="mt-3 flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          data-testid={`toggle-details-${idx}`}
        >
          {expanded[idx] ? (
            <>
              <ChevronUp size={14} /> {t("experience.hideDetails")}
            </>
          ) : (
            <>
              <ChevronDown size={14} /> {t("experience.showDetails")}
            </>
          )}
        </button>

        {expanded[idx] && (
          <div className="mt-3 space-y-3 animate-in slide-in-from-top-1 duration-200">
            {achievements.map((a, aIdx) => (
              <div key={aIdx} className="space-y-1">
                <p className="text-xs font-mono text-emerald-400/70 uppercase tracking-wider">
                  {a.category}
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed pl-3 border-l border-zinc-800">
                  {a.description}
                </p>
              </div>
            ))}
            {/* Tech stack tags */}
            {exp.techStack && (
              <div className="pt-2">
                <p className="text-[10px] text-zinc-600 uppercase tracking-widest mb-2">
                  {t("experience.techStack")}
                </p>
                <div className="flex flex-wrap gap-1">
                  {exp.techStack.map((tech, tIdx) => (
                    <Badge
                      key={tIdx}
                      variant="outline"
                      className="border-zinc-800 text-zinc-500 bg-zinc-900/50 text-[10px] font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </>
    );
  };

  return (
    <section id="experience" className="pt-6 pb-4">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label={t("experience.label")}
          title={t("experience.title")}
          subtitle={t("experience.subtitle")}
        />
        <div className="mt-12 relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-zinc-800 hidden md:block" />

          <div className="space-y-6">
            {groupedExperience.map((group) => {
              const isGrouped = group.roles.length > 1;
              const groupCurrent = group.roles.some(({ exp }) => exp.current);

              const groupPeriod = mergePeriods(
                group.roles.map(({ exp }) => exp.period)
              );
              const firstExp = group.roles[0].exp;

              return (
                <div
                  key={`${group.company}-${group.roles[0].idx}`}
                  className="relative flex gap-6"
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex flex-col items-center pt-1.5">
                    <div
                      className={`w-[10px] h-[10px] rounded-full border-2 ${
                        groupCurrent
                          ? "border-emerald-400 bg-emerald-400/30"
                          : "border-zinc-600 bg-zinc-800"
                      }`}
                    />
                  </div>

                  {/* Company card with stacked roles */}
                  <Card className="bg-[#111113] border-zinc-800/60 hover:border-emerald-500/25 transition-colors duration-300 flex-1">
                    <CardContent className="p-5">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                            <Building2 size={17} className="text-emerald-400" />
                          </div>
                          <div>
                            <h3 className="text-emerald-400 font-mono font-semibold text-sm sm:text-[15px] leading-snug">
                              {group.company}
                            </h3>
                            <p className="mt-1 flex items-center gap-1 text-xs text-zinc-500">
                              <MapPin size={12} />
                              {translateLocation(firstExp.location)}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 sm:shrink-0 sm:pl-0 pl-12">
                          <span className="font-mono text-zinc-300">
                            {translatePeriod(groupPeriod, t)}
                          </span>
                          <Badge
                            variant="outline"
                            className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono px-2 py-0"
                          >
                            {calcDuration(groupPeriod, t)}
                          </Badge>
                        </div>
                      </div>

                      <div className="mt-5 relative border-l border-emerald-500/25 pl-5 sm:pl-6 space-y-5">
                        {group.roles.map(({ exp, idx }, roleIndex) => (
                          <div key={idx}>
                            {roleIndex > 0 && (
                              <div className="border-t border-zinc-800/70 mb-5" />
                            )}
                            <div className="relative">
                              <span className="absolute -left-[25px] sm:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-emerald-400 bg-[#111113]" />
                              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5">
                                <div>
                                  <h4 className="text-white font-semibold text-[15px] leading-snug">
                                    {exp.role}
                                  </h4>
                                  {exp.client && (
                                    <p className="mt-1 text-zinc-500 text-xs">
                                      {t("experience.client")}: {exp.client}
                                    </p>
                                  )}
                                </div>
                                {isGrouped && (
                                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 sm:shrink-0">
                                    <span className="font-mono text-zinc-400">
                                      {translatePeriod(exp.period, t)}
                                    </span>
                                    <Badge
                                      variant="outline"
                                      className="border-zinc-700 text-zinc-400 text-[10px] font-mono px-2 py-0"
                                    >
                                      {calcDuration(exp.period, t)}
                                    </Badge>
                                  </div>
                                )}
                              </div>

                              {exp.current && (
                                <Badge className="mt-2 bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px] font-mono">
                                  {t("experience.current")}
                                </Badge>
                              )}

                              {renderRoleDetails(exp, idx)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================
   CERTIFICATIONS SECTION
   ============================ */
const CertificationsSection = () => {
  const { t, lang } = useLanguage();
  const languageNames = t("languageNames") || {};
  const proficiencyLevels = t("proficiencyLevels") || {};
  const localizedCertifications = certifications(lang);
  const localizedEducation = education(lang);
  return (
  <section id="certifications" className="pt-6 pb-4 bg-[#0c0c0e]">
    <div className="max-w-6xl mx-auto px-6">
      <SectionHeading
        label={t("credentials.label")}
        title={t("credentials.title")}
        subtitle={t("credentials.subtitle")}
      />

      {/* Certifications */}
      <h3 className="mt-12 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-5">{t("credentials.certifications")}</h3>
      <div className="grid sm:grid-cols-2 gap-5">
        {localizedCertifications.map((cert) => {
          const Icon = certIcons[cert.icon] || Award;
          const Wrapper = cert.link ? "a" : "div";
          const wrapperProps = cert.link ? { href: cert.link, target: "_blank", rel: "noopener noreferrer" } : {};
          return (
            <Card
              key={cert.id}
              className={`bg-[#111113] border-zinc-800/60 hover:border-emerald-500/20 transition-all duration-300 group ${cert.link ? "cursor-pointer" : ""}`}
            >
              <Wrapper {...wrapperProps}>
              <CardContent className="p-5 text-center space-y-3 relative">
                {cert.link && (
                  <ArrowUpRight size={14} className="absolute top-3 right-3 text-zinc-700 group-hover:text-emerald-400 transition-colors" />
                )}
                <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:scale-105 transition-all duration-300">
                  <Icon size={22} className="text-emerald-400" />
                </div>
                <p className="text-sm text-zinc-300 font-medium leading-snug">
                  {cert.title}
                </p>
                <p className="text-xs text-zinc-500">{cert.issuer} &middot; {cert.year}</p>
              </CardContent>
              </Wrapper>
            </Card>
          );
        })}
      </div>

      {/* Education */}
      <h3 className="mt-16 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-5">{t("credentials.education")}</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {localizedEducation.map((edu) => {
          return (
          <Card
            key={edu.id}
            className="bg-[#111113] border-zinc-800/60 hover:border-emerald-500/20 transition-colors duration-300"
          >
            <CardContent className="p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                <GraduationCap size={20} className="text-emerald-400" />
              </div>
              <div className="space-y-1">
                <h3 className="text-white font-semibold text-sm">{edu.degree}</h3>
                <p className="text-emerald-400 text-sm font-mono">
                  {edu.institution}
                </p>
                <p className="text-zinc-500 text-xs font-mono">{edu.period}</p>
              </div>
            </CardContent>
          </Card>
          );
        })}
      </div>

      {/* Languages */}
      <h3 className="mt-16 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-5">{t("credentials.languages")}</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {profileData.languages.map((lang, idx) => (
          <Card
            key={idx}
            className="bg-[#111113] border-zinc-800/60 hover:border-emerald-500/20 transition-colors duration-300"
          >
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <Globe size={17} className="text-emerald-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">
                  {languageNames[lang.name] || lang.name}
                </h3>
              </div>
              <p className="text-xs text-zinc-500">
                {proficiencyLevels[lang.level] || lang.level}
              </p>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500/60 rounded-full transition-all duration-700"
                  style={{ width: levelBarWidth[lang.level] || "50%" }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
  );
};

/* ============================
   CONTACT SECTION
   ============================ */
const ContactSection = () => {
  const [formData, setFormData] = useState(EMPTY_CONTACT_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const successTimerRef = useRef(null);
  const { t } = useLanguage();

  useEffect(
    () => () => {
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
    },
    []
  );

  const showSuccess = () => {
    setSubmitted(true);
    if (successTimerRef.current) clearTimeout(successTimerRef.current);
    successTimerRef.current = setTimeout(() => setSubmitted(false), 4000);
  };

  const handleChange = (field) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "name" || field === "message") {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    setError(false);
    const name = formData.name.trim();
    const message = formData.message.trim();
    const validationErrors = validateContactForm({ name, message });
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }
    setFieldErrors({});

    // Honeypot field filled: silently drop bot submissions without calling Web3Forms.
    if (formData.botcheck) {
      setFormData(EMPTY_CONTACT_FORM);
      showSuccess();
      return;
    }

    setSending(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONTACT_REQUEST_TIMEOUT_MS);
    try {
      // Web3Forms delivers directly to the inbox tied to the access key.
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          message,
          from_name: "Portfolio Contact Form",
          subject: `Portfolio Contact: ${name.replace(/[\r\n]+/g, " ")}`,
          botcheck: "",
        }),
      });
      let result = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }
      if (!response.ok || result?.success !== true) {
        throw new Error("Web3Forms submission failed");
      }
      setFormData(EMPTY_CONTACT_FORM);
      showSuccess();
    } catch {
      setError(true);
    } finally {
      clearTimeout(timeoutId);
      setSending(false);
    }
  };

  return (
    <section id="contact" className="pt-6 pb-16 bg-[#0c0c0e]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label={t("contact.label")}
          title={t("contact.title")}
          subtitle={t("contact.subtitle")}
        />
        <div className="mt-12 grid md:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-6">
            <Card className="bg-[#111113] border-zinc-800/60">
              <CardContent className="p-6 space-y-5">
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                    <Linkedin size={18} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">
                      {t("contact.linkedin")}
                    </p>
                    <p className="text-zinc-300 text-sm group-hover:text-emerald-400 transition-colors">
                      LinkedIn Profile
                    </p>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="ml-auto text-zinc-600 group-hover:text-emerald-400 transition-colors"
                  />
                </a>
                <Separator className="bg-zinc-800" />
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                    <Github size={18} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">
                      {t("contact.github")}
                    </p>
                    <p className="text-zinc-300 text-sm group-hover:text-emerald-400 transition-colors">
                      github.com/wills1994
                    </p>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="ml-auto text-zinc-600 group-hover:text-emerald-400 transition-colors"
                  />
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <Card className="bg-[#111113] border-zinc-800/60">
            <CardContent className="p-6">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-3 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <Mail size={20} className="text-emerald-400" />
                  </div>
                  <p className="text-white font-medium">{t("contact.sent")}</p>
                  <p className="text-zinc-500 text-sm">
                    {t("contact.sentSub")}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-botcheck">Leave this field empty</label>
                    <input
                      id="contact-botcheck"
                      name="botcheck"
                      type="checkbox"
                      tabIndex={-1}
                      autoComplete="off"
                      checked={formData.botcheck}
                      onChange={handleChange("botcheck")}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs text-zinc-500 uppercase tracking-wider"
                    >
                      {t("contact.name")}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={CONTACT_LIMITS.nameMin}
                      maxLength={CONTACT_LIMITS.nameMax}
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange("name")}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                      className={`w-full bg-zinc-900/50 border rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-1 transition-colors ${
                        fieldErrors.name
                          ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/20"
                          : "border-zinc-800 focus:border-emerald-500/50 focus:ring-emerald-500/20"
                      }`}
                      placeholder={t("contact.namePlaceholder")}
                    />
                    {fieldErrors.name && (
                      <p id="contact-name-error" role="alert" className="text-red-400 text-xs">
                        {t(fieldErrors.name)}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-xs text-zinc-500 uppercase tracking-wider"
                    >
                      {t("contact.message")}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      minLength={CONTACT_LIMITS.messageMin}
                      maxLength={CONTACT_LIMITS.messageMax}
                      value={formData.message}
                      onChange={handleChange("message")}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                      className={`w-full bg-zinc-900/50 border rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-1 transition-colors resize-none ${
                        fieldErrors.message
                          ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/20"
                          : "border-zinc-800 focus:border-emerald-500/50 focus:ring-emerald-500/20"
                      }`}
                      placeholder={t("contact.messagePlaceholder")}
                    />
                    {fieldErrors.message && (
                      <p id="contact-message-error" role="alert" className="text-red-400 text-xs">
                        {t(fieldErrors.message)}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    disabled={sending}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white h-11 text-sm disabled:opacity-50"
                  >
                    {sending ? t("contact.sending") : t("contact.send")}
                  </Button>
                  {error && (
                    <p role="alert" className="text-red-400 text-xs text-center mt-2">
                      {t("contact.error")}
                    </p>
                  )}
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

/* ============================
   FOOTER
   ============================ */
const Footer = () => {
  const { t } = useLanguage();
  return (
  <footer className="border-t border-zinc-800/60 py-8">
    <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-xs text-zinc-600">
        &copy; 2027 Wilson Pinto Dsouza. {t("footer.rights")}
      </p>
      <div className="flex gap-4">
        <a
          href={`mailto:${profileData.email}`}
          className="text-zinc-600 hover:text-emerald-400 transition-colors"
        >
          <Mail size={16} />
        </a>
        <a
          href={profileData.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-600 hover:text-emerald-400 transition-colors"
        >
          <Linkedin size={16} />
        </a>
        <a
          href={profileData.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-600 hover:text-emerald-400 transition-colors"
        >
          <Github size={16} />
        </a>
      </div>
    </div>
  </footer>
  );
};

/* ============================
   SECTION HEADING HELPER
   ============================ */
const SectionHeading = ({ label, title, subtitle }) => (
  <div className="space-y-3">
    <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
      {label}
    </span>
    <h2 className="text-3xl font-bold text-white tracking-tight">{title}</h2>
    {subtitle && <p className="text-zinc-500 text-sm max-w-lg">{subtitle}</p>}
  </div>
);

export {
  SkillsSection,
  ExperienceSection,
  CertificationsSection,
  ContactSection,
  Footer,
};
