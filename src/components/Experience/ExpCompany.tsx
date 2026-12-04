import React from 'react';
import Image, { type StaticImageData } from 'next/image';
import type { ExperienceItem } from '../../types/portfolio';
import styles from './index.module.scss';

interface ExpCompanyProps {
  textContent: ExperienceItem;
  logo: StaticImageData;
}

/** Renders a single company entry in the professional experience section. */
function ExpCompany({ textContent, logo }: ExpCompanyProps) {
  return (
    <div className="contentText">
      <div className={styles.companyItem}>
        <div className={styles.companyImg}>
          <Image
            src={logo}
            placeholder="blur"
            width={75}
            height={75}
            className={styles.companyLogo}
            alt={`${textContent.companyName} Logo`}
          />
        </div>

        <div className={styles.companyTitle}>
          <h3>{textContent.companyName}</h3>
        </div>
        <div className={styles.companyDescription}>
          <ul>
            {textContent.descriptions.first ? <li>{textContent.descriptions.first}</li> : ''}
            {textContent.descriptions.second ? <li>{textContent.descriptions.second}</li> : ''}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ExpCompany;
