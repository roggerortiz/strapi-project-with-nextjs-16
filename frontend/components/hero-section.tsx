/* eslint-disable @next/next/no-img-element */
import { STRAPI_BASE_URL } from '@/lib/strapi'
import Link from 'next/link'

const styles = {
  header: 'relative h-[600px] overflow-hidden',
  backgroundImage: 'absolute inset-0 object-cover aspect-[1920/1080] w-full h-full',
  overlay: 'relative z-10 flex flex-col items-center justify-center h-full text-center text-white bg-black/50',
  heading: 'text-4xl font-bold md:text-5xl lg:text-6xl',
  subHeading: 'mt-4 text-lg md:text-xl lg:text-2xl',
  button:
    'mt-8 inline-flex items-center justify-center px-6 py-3 text-base font-medium text-black bg-white rounded-md shadow hover:bg-gray-100 transition-colors'
}

export function HeroSection({
  data
}: {
  data: {
    heading: string
    subHeading: string
    link: {
      href: string
      label: string
    }
    image: {
      url: string
      alternativeText: string
    }
  }
}) {
  if (!data) {
    return null
  }

  const { heading, subHeading, link, image } = data
  const imageUrl = image.url.startsWith('http') ? image.url : `${STRAPI_BASE_URL}${image.url}`

  return (
    <header className={styles.header}>
      <img
        alt={image.alternativeText}
        className={styles.backgroundImage}
        height={1080}
        width={1920}
        src={imageUrl}
      />
      <div className={styles.overlay}>
        <h1 className={styles.heading}>{heading}</h1>
        <p className={styles.subHeading}>{subHeading}</p>
        <Link
          className={styles.button}
          href={link.href}
        >
          {link.label}
        </Link>
      </div>
    </header>
  )
}
