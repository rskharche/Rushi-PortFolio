import Reveal from './Reveal'

function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <span className="eyebrow">
        <span className="h-px w-6 bg-brand-400/70" />
        {eyebrow}
      </span>
      <h2 className="heading mt-5 text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-[3.4rem]">
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed text-slate-400 sm:text-lg ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
          {description}
        </p>
      )}
    </Reveal>
  )
}

export default SectionHeading
