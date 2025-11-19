import React, { useEffect, useState } from "react";
import styles from "./Home.module.css";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTerminal,
  faNetworkWired,
  faGlobe,
  faArrowRight,
  faClock,
  faTag,
  faEnvelope,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import aboutImage from "../../assets/about-image.webp";
import { NavLink } from "react-router-dom";
import blogimg2 from "../../assets/blog2.jpeg";
import blogimg3 from "../../assets/blog3.webp";

const API_URL = "http://localhost:8000/api/labs/";
const CONTACT_URL = "http://localhost:8000/api/contact/";

const Home = () => {
  const { t } = useTranslation();
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setLabs(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleScroll = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setSuccessMsg("");
    setErrorMsg("");

    fetch(CONTACT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to send message");
        return res.json();
      })
      .then(() => {
        setSuccessMsg(
          t("contact.form.success_message") || "Message sent successfully!"
        );
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => {
        setErrorMsg(
          t("contact.form.error_message") || "Something went wrong. Try again."
        );
      })
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <div className={styles.home}>
      <div className={styles.head}>
        <h1>{t("home.title")}</h1>
        <h3>{t("home.subtitle")}</h3>
        <div className={styles.head__buttons}>
          <button onClick={() => handleScroll("labs-section")}>
            <FontAwesomeIcon icon={faTerminal} />
            {t("header.labs")}
          </button>
          <button onClick={() => handleScroll("blogs-section")}>
            {t("header.blog")}
          </button>
        </div>
      </div>

      <div className={styles.about} id="about-section">
        <h2>{t("about.title")}</h2>
        <div className={styles.container}>
          <div className={styles.about__container}>
            <div className={styles.about__img}>
              <div className={styles.aboutimg__bckg}></div>
              <img src={aboutImage} alt={t("about.fullname")} />
            </div>
            <div className={styles.about__text}>
              <h3>{t("about.fullname")}</h3>
              <span>{t("about.role")}</span>
              <p>{t("about.desc")}</p>
              <div className={styles.about__tags}>
                {labs.map((tag) => (
                  <span
                    key={tag.id}
                    style={{
                      background: tag.background,
                      color: tag.color,
                    }}
                  >
                    <FontAwesomeIcon
                      icon={
                        tag.key === "linux"
                          ? faTerminal
                          : tag.key === "networking"
                          ? faNetworkWired
                          : faGlobe
                      }
                      style={{ marginRight: "8px" }}
                    />
                    {tag.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.labs} id="labs-section">
        <h2>{t("labs.title")}</h2>
        <div className={styles.container}>
          <div className={styles.labs__container}>
            {loading ? (
              <div>Loading...</div>
            ) : (
              labs.map((lab) => (
                <div key={lab.id} className={styles.labCard}>
                  <FontAwesomeIcon
                    icon={
                      lab.key === "linux"
                        ? faTerminal
                        : lab.key === "networking"
                        ? faNetworkWired
                        : faGlobe
                    }
                    style={{
                      backgroundColor: lab.background,
                      color: lab.color,
                    }}
                  />
                  <h3>{lab.title}</h3>
                  <p>{lab.description}</p>
                  <NavLink to={`/labs/${lab.key}`} style={{ color: lab.color }}>
                    {t("labs.read_more")}{" "}
                    <FontAwesomeIcon icon={faArrowRight} />
                  </NavLink>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className={styles.blogs} id="blogs-section">
        <h2>{t("blog.title")}</h2>
        <div className={styles.container}>
          <div className={styles.blogs__container}>
            {[
              {
                img: aboutImage,
                title: t("blog.ubuntu.title"),
                description: t("blog.ubuntu.description"),
                date: t("blog.ubuntu.date"),
                tag: t("blog.tag.linux"),
                link: "/blog/ubuntu-server-22-04-installation",
              },
              {
                img: blogimg2,
                title: t("blog.second.title"),
                description: t("blog.second.description"),
                date: t("blog.second.date"),
                tag: t("blog.tag.networking"),
                link: "/blog/second-post",
              },
              {
                img: blogimg3,
                title: t("blog.third.title"),
                description: t("blog.third.description"),
                date: t("blog.third.date"),
                tag: t("blog.tag.devops"),
                link: "/blog/third-post",
              },
            ].map((post, index) => (
              <div key={index} className={styles.blog__card}>
                <div className={styles.blog__img}>
                  <img src={post.img} alt={post.title} />
                </div>
                <div className={styles.blog__text}>
                  <div className={styles.blog__head}>
                    <span>
                      <FontAwesomeIcon icon={faTag} /> {post.tag}
                    </span>
                    <div className={styles.blog__time}>
                      <FontAwesomeIcon icon={faClock} />
                      <p>{t("blog.reading_time")}</p>
                    </div>
                  </div>
                  <div className={styles.blog__detail}>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                  </div>
                  <div className={styles.blog__footer}>
                    <span>{post.date}</span>
                    <NavLink to={post.link}>
                      {t("blog.read_more")}{" "}
                      <FontAwesomeIcon icon={faArrowRight} />
                    </NavLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.contact} id="contact-section">
        <h2>{t("contact.title")}</h2>
        <div className={styles.container}>
          <div className={styles.contact__container}>
            <div className={styles.contact__text}>
              <h4>{t("contact.get_in_touch")}</h4>
              <div className={styles.info}>
                <div className={styles.contact__email}>
                  <FontAwesomeIcon icon={faEnvelope} />
                  <div className={styles.contact__list}>
                    <p>{t("contact.email_label")}</p>
                    <span>{t("contact.email_value")}</span>
                  </div>
                </div>
                <div className={styles.contact__phone}>
                  <FontAwesomeIcon icon={faPhone} />
                  <div className={styles.contact__list}>
                    <p>{t("contact.phone_label")}</p>
                    <span>{t("contact.phone_value")}</span>
                  </div>
                </div>
                <div className={styles.contact__location}>
                  <FontAwesomeIcon icon={faGlobe} />
                  <div className={styles.contact__list}>
                    <p>{t("contact.location_label")}</p>
                    <span>{t("contact.location_value")}</span>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className={styles.contact__form}>
              <div className={styles.form__input}>
                <p>{t("contact.form.name_label")}</p>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.form__input}>
                <p>{t("contact.form.email_label")}</p>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.form__input}>
                <p>{t("contact.form.message_label")}</p>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" disabled={sending}>
                {sending
                  ? t("contact.form.sending") || "Sending..."
                  : t("contact.form.submit_button")}
              </button>

              {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
              {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
