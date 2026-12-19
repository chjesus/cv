import SplitText from '@*/components/SplitText'

interface HeaderTitleProps {
  title: string
  classNames?: string
}

const HeaderTitle = ({ title, classNames }: HeaderTitleProps) => {
  const handleAnimationComplete = () => {
    console.log('All letters have animated!')
  }

  return (
    <SplitText
      text={title}
      effect="rise"
      splitType="chars"
      className={classNames}
      delay={50}
      duration={1.25}
      staggerFrom="start"
      trigger="view"
      hoverEffect="lift"
      loop={false}
      loopDelay={1.5}
      mask={false}
      threshold={0.1}
      rootMargin="-100px"
      textAlign="center"
      onLetterAnimationComplete={handleAnimationComplete}
    />
  )
}

export default HeaderTitle
