import React from "react";
import styles from "./Footer.module.css";
import logo from "../../assets/logo.png";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footer__container}>
          <div className={styles.footer__logo}>
            <div className={styles.logo}>
              <img src={logo} alt={t("footer.logo.alt")} />
              <h2>{t("footer.logo.name")}</h2>
            </div>
            <p>{t("footer.logo.description")}</p>

            <div className={styles.socials__icons}>
              <NavLink to={"https://github.com/IlkinNureddinov"}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-github h-5 w-5"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </NavLink>

              <NavLink
                to={"https://www.linkedin.com/in/ilkin-nureddinov-2bb3b0243/"}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-linkedin h-5 w-5"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </NavLink>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-mail h-5 w-5"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
            </div>
          </div>
          <div className={styles.footer__link}>
            <h2>{t("footer.quick_links")}</h2>
            <ul>
              <li>
                <NavLink to="/">{t("header.home")}</NavLink>
              </li>
              <li>
                <NavLink to="/about">{t("header.about")}</NavLink>
              </li>
              <li>
                <NavLink to="/labs">{t("header.labs")}</NavLink>
              </li>
              <li>
                <NavLink to="/blog">{t("header.blog")}</NavLink>
              </li>
              <li>
                <NavLink to="/contact">{t("header.contact")}</NavLink>
              </li>
            </ul>
          </div>

          <div className={styles.categories}>
            <h2>{t("footer.categories.title")}</h2>
            <ul>
              <li>
                <NavLink to="/category/linux">
                  {t("footer.categories.linux")}
                </NavLink>
              </li>
              <li>
                <NavLink to="/category/network">
                  {t("footer.categories.network")}
                </NavLink>
              </li>
              <li>
                <NavLink to="/category/tutorials">
                  {t("footer.categories.tutorials")}
                </NavLink>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.copyright}>
          <p>{t("footer.copyright")}</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
