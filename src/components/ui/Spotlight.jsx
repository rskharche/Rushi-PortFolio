/** A card that shows a soft highlight following the cursor. */
function Spotlight({ as: Tag = 'div', className = '', children, ...rest }) {
  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag onMouseMove={handleMove} className={`card spotlight ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export default Spotlight
