/**
 * ThemesGrid Component - NP Equities
 *
 * Investment themes/sectors display with icons and descriptions.
 * Clean, scannable card layout.
 */

import styles from './ThemesGrid.module.css'

interface Theme {
  title: string
  description: string
  icon?: string
  examples?: string[]
}

interface ThemesGridProps {
  themes: Theme[]
  title?: string
  subtitle?: string
}

export default function ThemesGrid({
  themes,
  title = 'Investment Themes',
  subtitle,
}: ThemesGridProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        <div className={styles.grid}>
          {themes.map((theme, index) => (
            <div key={index} className={styles.card}>
              {theme.icon && (
                <div className={styles.iconWrapper}>
                  <div className={styles.icon}>{theme.icon}</div>
                </div>
              )}
              <h3 className={styles.themeTitle}>{theme.title}</h3>
              <p className={styles.description}>{theme.description}</p>
              {theme.examples && theme.examples.length > 0 && (
                <div className={styles.examples}>
                  <p className={styles.examplesLabel}>Focus areas:</p>
                  <ul className={styles.examplesList}>
                    {theme.examples.map((example, idx) => (
                      <li key={idx}>{example}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
