import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "./Header.module.css";
import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  const { t, i18n } = useTranslation();
  const [langOpen, setLangOpen] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLangOpen(false);
  };

  const currentLang =
    i18n.language === "az" ? t("header.azerbaijani") : t("header.english");

  const handleScroll = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <img src={logo} alt="Logo" />
          <h2>{t("header.Fullname")}</h2>
        </div>

        <ul className={styles.nav}>
          <li>
            <NavLink to="/">
              {t("header.home")}
            </NavLink>
          </li>
          <li>
            <a href="#" onClick={() => handleScroll("about-section")}>
              {t("header.about")}
            </a>
          </li>
          <li>
            <a href="#" onClick={() => handleScroll("labs-section")}>
              {t("header.labs")}
            </a>
          </li>
          <li>
            <a href="#" onClick={() => handleScroll("blogs-section")}>
              {t("header.blog")}
            </a>
          </li>
          <li>
            <a href="#" onClick={() => handleScroll("contact-section")}>
              {t("header.contact")}
            </a>
          </li>
        </ul>

        <div className={styles.language}>
          <div
            className={styles.languageToggle}
            onClick={() => setLangOpen(!langOpen)}
          >
            <FontAwesomeIcon icon={faGlobe} />
            <span>{currentLang}</span>
          </div>

          {langOpen && (
            <div className={styles.languageMenu}>
              <div onClick={() => changeLanguage("en")}>
                {t("header.english")}
              </div>
              <div onClick={() => changeLanguage("az")}>
                {t("header.azerbaijani")}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
