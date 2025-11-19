import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./LabDetail.module.css";

const API_URL = "http://localhost:8000/api/labs/";

const LabDetail = () => {
  const { labKey } = useParams();
  const { t } = useTranslation();
  const [lab, setLab] = useState(null);
  const [loading, setLoading] = useState(true);
  const [previewImg, setPreviewImg] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}${labKey}/`)
      .then((res) => res.json())
      .then((data) => {
        setLab(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [labKey]);

  if (loading) {
    return <div className={styles.labDetail}>Loading...</div>;
  }

  if (!lab) {
    return (
      <div className={styles.notFound}>
        <h2>{t("labs.not_found")}</h2>
      </div>
    );
  }

  return (
    <div
      className={styles.labDetail}
      style={{ background: lab.background, color: lab.text_color }}
    >
      <div
        className={styles.header}
        style={{ background: lab.background, color: lab.text_color }}
      >
        <h1 style={{ color: lab.color }}>{lab.title}</h1>
        <p style={{ color: lab.text_color }}>{lab.description}</p>
      </div>
      <div className={styles.content}>
        <h2 style={{ color: lab.color }}>{t("labs.detail_title")}</h2>
        <p>{lab.detail}</p>
        {lab.extra && (
          <div className={styles.extraSection}>
            <h3 style={{ color: lab.color }}>{lab.extra.title}</h3>
            <p>{lab.extra.description}</p>
            <h4 style={{ color: lab.color }}>Goal</h4>
            <ul>
              {lab.extra.goal.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <h4 style={{ color: lab.color }}>Contents</h4>
            <ul>
              {lab.extra.contents.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <h4 style={{ color: lab.color }}>System Details</h4>
            <ul>
              {lab.extra.system.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <div className={styles.labImageGallery}>
              {lab.images &&
                lab.images.map((imgObj, idx) => (
                  <div key={imgObj.id || idx} className={styles.labImageWrap}>
                    <img
                      src={imgObj.image}
                      alt={`${lab.key} Lab ${idx + 1}`}
                      className={styles.labImage}
                      onClick={() => setPreviewImg(imgObj.image)}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
      {previewImg && (
        <div
          className={styles.previewModal}
          onClick={() => setPreviewImg(null)}
        >
          <div className={styles.previewBackdrop}></div>
          <img src={previewImg} alt="Preview" className={styles.previewImg} />
        </div>
      )}
    </div>
  );
};

export default LabDetail;
