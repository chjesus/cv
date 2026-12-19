import FadeContent from '@*/components/FadeContent'

interface FadeContentProps {
  children: React.ReactNode
}

const FadeElement = (props: FadeContentProps) => {
  const { children } = props
  return (
    <FadeContent
      effect="mist"
      duration={1.8}
      ease="power2.out"
      threshold={0.1}
    >
      {children}
    </FadeContent>
  )
}

export default FadeElement