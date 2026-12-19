import React, { useState, useCallback, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardAltIcon from "@mui/icons-material/KeyboardAlt";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import { Tooltip } from "@mui/material";
import { getUserName, getUserTag } from "../../services/userIdentity";
import { getRank, getBestEffectiveWpm } from "../../services/badges";
import { useLocale } from "../../context/LocaleContext";
import ProfileModal from "./ProfileModal";

// Holiday easter egg: a Santa hat on the wordmark for Christmas week,
// Dec 18-26 every year. Date-gated so it appears and leaves on its own.
const isHolidaySeason = () => {
  const now = new Date();
  return now.getMonth() === 11 && now.getDate() >= 18 && now.getDate() <= 26;
};

// Pixel Santa hat sampled at display size, inlined as a data URI so
// the easter egg needs no asset file.
const SANTA_HAT_PIXELS =
  "data:image/png;base64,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";

const SantaHat = () => (
  <img className="logo-hat" src={SANTA_HAT_PIXELS} alt="" aria-hidden="true" />
);

const BANNER_DISMISS_KEY = "eletypes-banner-dismissed";
// Bump when the active banner set changes so previously-dismissed users see
// the new headline.
const BANNER_VERSION = "banners-v7";

// Banner items shown in the header ticker. Old items kept in ALL_NEWS_KEYS
// for the profile modal so the news log doesn't lose history.
export const BANNER_KEYS = [];

// All news items including old ones — used by profile modal news tab
export const ALL_NEWS_KEYS = [
  ...BANNER_KEYS,
  // Retired from the header ticker (2026-12-18) — move back to BANNER_KEYS
  // to restore.
  {
    id: "customization",
    bannerTextKey: "banner_customization",
    fullTextKey: "banner_customization_full",
    highlights: [
      { placeholder: "Custom Themes" },
      { placeholder: "Custom Words" },
      { placeholder: "自定义主题" },
      { placeholder: "自定义词组" },
    ],
  },
  // Temporarily retired from the header ticker (2026-10-16) — move back to
  // BANNER_KEYS to restore.
  {
    id: "creator-recruit",
    bannerTextKey: "banner_creator_recruit",
    fullTextKey: "banner_creator_recruit_full",
    highlights: [
      { placeholder: "提交友链申请", link: "profile-tab:creators" },
      { placeholder: "submit your link", link: "profile-tab:creators" },
    ],
  },
  {
    id: "keyboard-lab",
    bannerTextKey: "banner_keyboard_lab",
    fullTextKey: "banner_keyboard_lab_full",
    link: "/keyboardlab",
    highlights: [
      {
        placeholder: "Keyboard Lab",
        link: "/keyboardlab",
      },
      {
        placeholder: "键盘实验室",
        link: "/keyboardlab",
      },
    ],
  },
  {
    id: "leaderboard",
    bannerTextKey: "banner_leaderboard",
    fullTextKey: "banner_leaderboard_full",
    highlights: [{ placeholder: "Leaderboard" }, { placeholder: "排行榜" }, { placeholder: "stats" }, { placeholder: "数据分析" }],
  },
  {
    id: "roblox",
    bannerTextKey: "banner_roblox",
    fullTextKey: "banner_roblox_full",
    link: "https://www.roblox.com/games/89217440428554/Type",
    highlights: [
      {
        placeholder: "Type!",
        link: "https://www.roblox.com/games/89217440428554/Type",
      },
    ],
  },
];

const isDismissed = () => {
  try {
    const stored = localStorage.getItem(BANNER_DISMISS_KEY);
    if (!stored) return false;
    const parsed = JSON.parse(stored);
    return parsed.version === BANNER_VERSION && parsed.dismissed === true;
  } catch {
    return false;
  }
};

const renderHighlighted = (text, highlights, theme) => {
  const parts = [];
  let remaining = text;
  let key = 0;
  while (remaining.length > 0) {
    let earliest = null;
    let earliestIdx = remaining.length;
    let matchedHighlight = null;
    for (const h of highlights) {
      const pattern = `{${h.placeholder}}`;
      const idx = remaining.indexOf(pattern);
      if (idx !== -1 && idx < earliestIdx) {
        earliest = pattern;
        earliestIdx = idx;
        matchedHighlight = h;
      }
    }
    if (!earliest) {
      parts.push(<span key={key++}>{remaining}</span>);
      break;
    }
    if (earliestIdx > 0) {
      parts.push(<span key={key++}>{remaining.slice(0, earliestIdx)}</span>);
    }
    const label = matchedHighlight.placeholder;
    // A "profile-tab:<id>" pseudo-URL opens the Profile modal on the
    // named tab instead of navigating out. Useful for in-app CTAs
    // (e.g., the creator-recruit banner) where the destination is a
    // pitch page that lives inside this app, not an external link.
    // Rendered as <a href="#"> with a click handler rather than
    // <button> so the element flows inline inside the banner's flex
    // container exactly like the external-link case — <button>'s
    // default inline-block layout broke the banner across 3 lines.
    if (typeof matchedHighlight.link === "string" && matchedHighlight.link.startsWith("profile-tab:")) {
      const tab = matchedHighlight.link.slice("profile-tab:".length);
      parts.push(
        <a
          key={key++}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            window.dispatchEvent(
              new CustomEvent("eletypes-open-profile", { detail: { tab } })
            );
          }}
          style={{ color: theme.stats, textDecoration: "underline", fontWeight: 600, cursor: "pointer" }}
        >
          {label}
        </a>
      );
    } else if (matchedHighlight.link) {
      parts.push(
        <a key={key++} href={matchedHighlight.link} target="_blank" rel="noopener noreferrer"
          style={{ color: theme.stats, textDecoration: "underline", fontWeight: 600 }}>
          {label}
        </a>
      );
    } else {
      parts.push(
        <span key={key++} style={{ color: theme.stats, fontWeight: 600 }}>{label}</span>
      );
    }
    remaining = remaining.slice(earliestIdx + earliest.length);
  }
  return parts;
};

const Logo = ({
  isFocusedMode,
  theme,
  soundMode,
  toggleSoundMode,
  isMusicMode,
  toggleMusicMode,
  toggleFocusedMode,
  isUltraZenMode,
  toggleUltraZenMode,
  customThemes,
  onActivateTheme,
  onCreateTheme,
  onEditTheme,
  onDeleteTheme,
  customWordLists,
  activeWordListId,
  onActivateWordList,
  onDeactivateWordList,
  onCreateWordList,
  onEditWordList,
  onDeleteWordList,
  onImportWordLists,
}) => {
  const { t } = useLocale();
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileInitialTab, setProfileInitialTab] = useState("profile");
  const [cardVisible, setCardVisible] = useState(true);
  const [userName, setUserNameState] = useState(() => getUserName());
  const [dismissed, setDismissed] = useState(() => isDismissed());

  // Re-read rank when scores change (triggered by Stats.jsx after session)
  const [rankVersion, setRankVersion] = useState(0);
  useEffect(() => {
    const handler = () => setRankVersion((v) => v + 1);
    window.addEventListener("eletypes-score-updated", handler);
    return () => window.removeEventListener("eletypes-score-updated", handler);
  }, []);
  void rankVersion;
  const bestEffective = getBestEffectiveWpm();
  const rank = getRank(bestEffective);
  const newsCount = dismissed ? 0 : BANNER_KEYS.length;
  const holiday = isHolidaySeason();


  const dismissAll = useCallback(() => {
    setDismissed(true);
    localStorage.setItem(
      BANNER_DISMISS_KEY,
      JSON.stringify({ version: BANNER_VERSION, dismissed: true })
    );
  }, []);

  const openProfile = (tab) => {
    setProfileInitialTab(tab || "profile");
    setProfileOpen(true);
    if (tab === "news") dismissAll();
  };

  // Allow other components to request the profile modal open on a specific
  // tab without prop-drilling. Mirrors the score-updated event pattern.
  useEffect(() => {
    const handler = (e) => openProfile(e?.detail?.tab || "profile");
    window.addEventListener("eletypes-open-profile", handler);
    return () => window.removeEventListener("eletypes-open-profile", handler);
  }, []);

  const toggleCard = () => {
    setCardVisible(!cardVisible);
  };

  return (
    <>
      <div
        className="header"
        style={{ visibility: isFocusedMode ? "hidden" : "visible" }}
      >
        <div className="logo-row">
          <div className="logo-top">
            <h1 className="logo-title">
              <span className="logo-word">
                {holiday && <SantaHat />}
                <span className="logo-accent">Ele Types</span>
              </span>{" "}
              <KeyboardAltIcon className="logo-icon" />
            </h1>
            <span className="user-greeting">
              {userName && `👋 ${userName}, `}
              {t("greeting_suffix")}
            </span>
          </div>
          {!dismissed && BANNER_KEYS.length > 0 && (
            <span className="header-banner">
              <span className="header-banner-prompt">&gt;</span>
              {BANNER_KEYS.map((banner, idx) => {
                const text = t(banner.bannerTextKey);
                return (
                  <span key={banner.id}>
                    {idx > 0 && <span className="header-banner-sep"> · </span>}
                    {theme ? renderHighlighted(text, banner.highlights, theme) : text}
                  </span>
                );
              })}
              <button className="header-banner-close" onClick={dismissAll}>
                <CloseIcon style={{ fontSize: "12px" }} />
              </button>
            </span>
          )}
        </div>
      </div>
      {theme && (
        <>
          {/* Profile button + name card area */}
          <div className="profile-area">
            {/* Keyboard Lab link */}
            <Tooltip title={t("keyboard_lab") || "Keyboard Lab"} placement="bottom">
              <a href="/keyboardlab" className="profile-btn" style={{ position: "relative", textDecoration: "none", marginRight: "12px" }}>
                <span className="profile-bracket">[</span>
                <DesignServicesIcon style={{ fontSize: "16px" }} />
                <span className="profile-bracket">]</span>
                <span style={{
                  position: "absolute", top: "-4px", right: "-8px",
                  fontSize: "7px", fontWeight: 700, letterSpacing: "0.5px",
                  textTransform: "uppercase", lineHeight: 1,
                  padding: "1px 3px", borderRadius: "3px",
                  background: "#4a90d9", color: "#fff",
                }}>beta</span>
              </a>
            </Tooltip>

            {/* Name card — slides in/out from the right */}
            <div className={`namecard ${cardVisible ? "namecard-visible" : "namecard-hidden"}`}>
              <div
                className="namecard-header"
                onClick={() => openProfile("profile")}
              >
                <span className="namecard-rank">
                  <span style={{ color: theme.textTypeBox }}>[</span>
                  <span style={{ color: rank.color, fontWeight: 700 }}>{rank.icon}</span>
                  <span style={{ color: theme.textTypeBox }}>]</span>
                </span>
                <div className="namecard-info">
                  <span className="namecard-name" style={{ color: theme.text }}>
                    {userName || t("click_to_set_name")}
                    <span className="namecard-tag" style={{ color: theme.textTypeBox }}>
                      {getUserTag()}
                    </span>
                  </span>
                  <span className="namecard-title" style={{ color: rank.color }}>
                    {t(rank.nameKey)}
                  </span>
                </div>
              </div>
            </div>

            {/* Slide toggle */}
            <button className="namecard-slide-btn" onClick={toggleCard}>
              <span style={{ color: theme.stats }}>
                {cardVisible ? "›" : "‹"}
              </span>
            </button>

            {/* Profile button */}
            <Tooltip title={t("profile")} placement="left">
              <button className="profile-btn" onClick={() => openProfile(newsCount > 0 ? "news" : "site")}>
                <span className="profile-bracket">[</span>
                <PersonOutlineIcon style={{ fontSize: "16px" }} />
                <span className="profile-bracket">]</span>
                {newsCount > 0 && (
                  <span className="profile-badge">{newsCount}</span>
                )}
              </button>
            </Tooltip>
          </div>

          <ProfileModal
            open={profileOpen}
            onClose={() => setProfileOpen(false)}
            theme={theme}
            onNameChange={(newName) => setUserNameState(newName)}
            isFocusedMode={isFocusedMode}
            toggleFocusedMode={toggleFocusedMode}
            soundMode={soundMode}
            toggleSoundMode={toggleSoundMode}
            isMusicMode={isMusicMode}
            toggleMusicMode={toggleMusicMode}
            isUltraZenMode={isUltraZenMode}
            toggleUltraZenMode={toggleUltraZenMode}
            initialTab={profileInitialTab}
            onNewsViewed={dismissAll}
            unviewedNewsCount={newsCount}
            customThemes={customThemes}
            onActivateTheme={onActivateTheme}
            onCreateTheme={onCreateTheme}
            onEditTheme={onEditTheme}
            onDeleteTheme={onDeleteTheme}
            customWordLists={customWordLists}
            activeWordListId={activeWordListId}
            onActivateWordList={onActivateWordList}
            onDeactivateWordList={onDeactivateWordList}
            onCreateWordList={onCreateWordList}
            onEditWordList={onEditWordList}
            onDeleteWordList={onDeleteWordList}
            onImportWordLists={onImportWordLists}
          />
        </>
      )}
    </>
  );
};

export default Logo;
