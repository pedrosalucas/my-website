import React from 'react';
import Image, { type StaticImageData } from 'next/image';
import { FaGithub } from 'react-icons/fa';
import { useLang } from '../../providers/LangPreference';
import type { ProjectData, ToolImage } from '../../types/portfolio';
import SocialButton from '../SocialButton';
import styles from './index.module.scss';

interface ProjectItemProps {
    textContent: ProjectData;
    Img?: StaticImageData;
    toolsImg?: ToolImage[];
    linkRepo: string;
    linkProject?: string;
}

/** Renders a single portfolio project card with tools, preview image, and links. */
function ProjectItem({ textContent, Img, toolsImg, linkRepo, linkProject }: ProjectItemProps) {
    const { messages } = useLang();

    return (
        <div className={styles.projectItem}>
            <div className={`contentText ${styles.projectText}`}>
                <h2>{textContent.title}</h2>
                <p className="contentText">{textContent.description}</p>

                <h3>
                    Status:
                    <span style={{ fontSize: '15px', fontWeight: 'normal', marginLeft: '10px' }}>
                        {textContent.status}
                    </span>
                </h3>

                <div
                    className={styles.projectTools}
                    style={{ display: Array.isArray(toolsImg) ? '' : 'none' }}
                >
                    <h3>Tools:</h3>
                    <div className={styles.tools}>
                        {Array.isArray(toolsImg)
                            ? toolsImg.map((item) => (
                                  <div key={item.alt} className="tooltip">
                                      <Image src={item} placeholder="blur" alt={item.alt} />
                                      {item.alt ? <span className="tooltiptext">{item.alt}</span> : ''}
                                  </div>
                              ))
                            : ''}
                    </div>
                </div>
            </div>

            <div className={`contentText ${styles.projectImage}`}>
                {Img ? <Image src={Img} placeholder="blur" alt="Image Project" /> : ''}
            </div>

            <div className={styles.containerButton}>
                {linkProject ? (
                    <SocialButton href={linkProject} bgcolor="#60d9fe">
                        🚀 &nbsp;{messages.projects.projectButton}
                    </SocialButton>
                ) : (
                    ''
                )}

                <SocialButton href={linkRepo} bgcolor="#161b22">
                    <FaGithub /> {messages.projects.repositoryButton}
                </SocialButton>
            </div>
        </div>
    );
}

export default ProjectItem;
