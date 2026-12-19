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

// Holiday easter egg: a random pixel ornament on the wordmark for
// Christmas week, Dec 18-26 every year. Date-gated so it appears and
// leaves on its own; one ornament is picked at random per page load.
const isHolidaySeason = () => {
  const now = new Date();
  return now.getMonth() === 11 && now.getDate() >= 18 && now.getDate() <= 26;
};

// Pixel ornaments sampled at display size, inlined as data URIs so the
// easter egg needs no asset files.
const HOLIDAY_ORNAMENTS = [
  { id: "hat", src: "data:image/png;base64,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" },
  { id: "snowflake", src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAWCAYAAADAQbwGAAADO0lEQVR4nJ3UX0zVZRjA8ecHlAx/cP4geJBkh7Wm688mI3eWhotDU/5lsxjW5KLcWsNF6NpaYOVybbSsLlpzXnSMyk3rRq0bLkpZkNlc69/mERTQiAOdc4acczj/fn/ebxctNgLl2HP57n0/7/M+755HJMc44dvFoap6VtqXlyu4Z5Uhz6YL5L2S5gW0wnX/kgtyBnsuhuRSNCnvp6blQkE9h/JrCT1ULYP52xahOYF60UbeCnRLccFdMmX+IIMkxUAJaxzymP2dlmtSi+KUtom1xT6OX5/DSt3gQH4Nxas3r1jTW8bHVyZpPxgma6Ww56+j/C2MPPDk7cEnXpmkP2ZgkgFSiIgMhOYRETk3BpaVhfQkCgNnUc2y2KIaJpJRqSzIk8Onlfy7O3BkUoYmQvjv1bS8fMRbvV/ytLu1udTPK9dufdkOvp9OosigyPBg7afEZ4J0HTlPAgiMJQHY/cYUZ0MmIiKj6eztn12q1yIiUlXehLKTbOu4SFvPKCf+sCkr2coa5+NYdoLmPUN4KxupcDyKYWdRZLAxl+J9Q2F+jKVwrK5B1xuYms/w6+xN0sCZhMHuAzM41+/DXbiZeRRZFIFrcTylTctn6t/7C0eDUV79KojX20rMNokbFn/OZXh3OM5AEr74bQLN/RJ6YRNzprU8VO7YjmGnERF5+eRNqjzNnLo6i6Xg8nSM8Wiap18bYf9ACN/O8zTuDS5AT7197Rao04+NyU9/pUhkFZ7SFrqPRxgegWd6x+l4/QbuQh9KWdiYPN87sxRq29m5sLixug/b/ufXPO7tHLtq4nRv4c3AGAcHQzS+OMpgxKDvUobOz6apKN2xdDgMD12WSpefjjNhrkz0aO2BuHjXtbKp7qi8U98iRZTI7yNp0bUKyaYN6f/EkGQsLWe7OkV33CcbNnSt3H73eFpRSqGUha/hc84FoX3fNxwbi7HO1UhgPEb317OUO/131su93xooDD764CRTCYVSChERSOHQ67BMiy8jydzQ/nCCtXodHX0RLoSjiIjs6okgIvLchzO49EdwFW1Bkck9S2WZZBVUlT+Mv+3wsgfLSrbmDoKJY5Xv/8+8/0bDC8E7xv4G+YQR74a8ZMcAAAAASUVORK5CYII=" },
  { id: "bell", src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAATCAYAAACQjC21AAADY0lEQVR4nJWUXUybVRjHf+dtaaF8DyhkswUBUUDcQBd1bsYl3MyLZc5gXLJd+BmTGS800Yku0fiVOKPeTGPkYjFmWebnsgk3RjSKNzhKGCOMr/LVBmZp2d62b9u37/t4NeJAqv6uzsk5+Z08/3POAzkwHvCJPPGQ5NqzHi3XYjpikxybI75925r02jMH//sBbwYaxHNoq7R/VC07SotEHrtHYm0+CRZWyZC7RszBb+UIhTmF6sbA3blN2g6YZF1ghoTGdyyWLJOvvB6iusbzhk7/rmp2DcwRcWeZOfgg5NkQS6DOB9QGIYD/WKkYSRdOu5ilAZ3DgSQ2TkbIYmk2F1sr6bwU4esSF71mHodaPJi6xZ7lKCPXjJtcNxG+rV6uN9fJ8havvEql1HuQ5IVCubXAIS+pCsm0+SXR4RNjp18+pmrzCN5SlaI33CKxBp9MnkBkbLeIeUGy412Snjksg0c98rSqlDtVsXS4iuRHh1d8O2tl+0m/vPzpUwLrbvm4RNSxoM7Kd6/QeOBhaDgOwR6UZZC3MkHT/Rb9hSs8Ky4MM8tJK8ViRQyXleBn6duYIUBjeZH88WUBpZ2nkOnPUZaJbeiAQSY0zuqCjvaul95lmyc7oHyPg7IKCA6myJe8jcL0uQpx1rai3GVgZsDKIGYCJI2xOEF0JsXUVB11fas4rHxqQ2HleNQr1jdX1YaSZXKvuPzNqKajqGwabAsxE2hkiAenic0mWZlU+KuCFGkFuLUM7bAmWxPa8U/EHmqR3tf7sYtLmPvwcSSbBlMHSaPPzeBUFgDLS0I2K3hnQ6pmIaIC62JTEmiVpJ7Ac+/b2BYQPk3ipyuww83V78fw7W8luzBLNGgQumwTiyr2nZdN35ya6kbO/KJxasRGnCVcPm3irtuLpFKgMpgLFzn3mUH9Vo3wvE3LXdD4/sbs14QA7VVF0tUUR1QePcM2AL++BtV3VyNYhAMRsCzGfteovcOm9YPNhRpA4M+46h5A1XjymV56j+lL+xj9zaL2kRhX+pZxOGwkqTg7qliNb/7D1oQ3ODHkQOZ/QBmruJ0OjtyeYn8P3PdGAZMTQleLTfWW3N3L+ffJeGRVhb4YlqX5FDHD4uwQdHfCYjzJmfEyXth9Hfhf/fafaS53y+iLSoaf+3fbX9N9pNT7oc+IAAAAAElFTkSuQmCC" },
  { id: "sleigh", src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAUCAYAAACXtf2DAAAD7ElEQVR4nK2VbUxbVRjH/+f29tKWtrSFvtxLX1bK4grLMHzQMSIaXAZG4/Al7MOCQyNmW6YBlxiMHzSRmPnBGM0k04BmYpRNi1niEpe4F42RLyZAHVNciHNMWTbapV0oo/Tev1+ASdw04P7JSZ4PJ//fOc9znvMI3E4PWIgbCpRwFvmjELfdtxaZnotzc0LjfuGlNhBmY2Id74jx3Y4wpS0VXB8PEvFqPg0/EY0R96+j+73KNUEkALh61MseD5hwuoFaG2p6Nbj+TOFgZTne+C0D5yYfzr0CPOJ0rRoizffKHO26Adc1DcG+izBOLeDJBy/hmazA8HQamigCMyYEvBKObyhDVGBVEFHhCHG4/RL0a2Zkj7uwvvc6bN9Uw1V7FbMHckjPObBQCkxNzOEtIdAgS3hN3MBkfmZ1hf/pYXDMpZF1TeREHa3bqok9cXbDx1BxgFNWPzP7NnJfVKZxeQejcvnq0qU6K/k5fBz3aEw4opxPVtOkhnhe8tDjcNOov4dZr5d9fonGcJRGfS3dtuAyZFMwTj7aysKH1luDS61BDspBjrpD5LlGTpQE+LJQySELh5Uw+xCgccTFYbPKAaGxBT7WyEG2mcrJ7a3MBKr4Lkrpc8ZWAOSlgKIIPxeyaP1YxvQXZxA5aMfOLjsWLubxUd5AkzCA/DxShgVTMDD4dQZmlwMj9Ta8few0focVJlhwJTu5ojbSUpDOTYruHh/GezNQO7pw9nkraACvdqq4YCqgzCwj1maBToFhLCCVKEDKBbGHBVyAgm1SHk1mCWpxmLcEAEC/vQ02fw6HtUGMzOnI5YknXAZOfA/0FBS8IymQjAW4ZAPadht2NaawH8DeMgMVLglndAm8mZSbus8TXaZ6lXI+blKZ7jbxBQTZjyB/dKh8XYRonAxw9nwdv1R83CtpLLwv8Qeryk+hcRei7IBKAOAxOwuHFEaw2DP65TY2OcBdO1p4/U2ZeipJziT5bMjNQo+LL4kAPxBhjjlVjjsD5L0PcY8UpjFk4QF5HXciyBhKlw+Z63QSAH7Z/bem/KMVXJhq5K/NZjKVpL64OJNkmS3CbKdgpwhxtwixA2HqX5VwYiv4lCjnYKWFh8MWxqyhZUO/LcytFu2fT9Zjr+SVdoX5AbDKHloB6o9Y2AA/v6s2M6KEaaSTbC6JUz+kEAASdxXxk3LB05stHGuQ/rsRNwBkqpOzRx5bhIzy1DYsxmepp5JshoVD28Hxz15c+5e+pchB/YSbNbYIC98Glm+lp5JUHVGWKH5mBlr+/8xQ7TFOtwsWTnq5yRahkT7LquIY9UQRN66vujNDaUlxq48jzTLjwvavxn8BTWn8216GYyIAAAAASUVORK5CYII=" },
];

const HolidayOrnament = () => {
  const [ornament] = useState(
    () => HOLIDAY_ORNAMENTS[Math.floor(Math.random() * HOLIDAY_ORNAMENTS.length)]
  );
  return (
    <img
      className={`logo-hat logo-hat--${ornament.id}`}
      src={ornament.src}
      alt=""
      aria-hidden="true"
    />
  );
};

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
                {holiday && <HolidayOrnament />}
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
