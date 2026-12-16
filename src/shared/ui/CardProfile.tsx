
import ProfileCard from '@/*/components/ProfileCard'

// interface CardProfileProps {
//   children: React.ReactNode
// }

const CardProfile = () => {
  // const { children } = props

  return (
    <div className="max-[820px]:order-2 mx-auto cursor-pointer">
      <ProfileCard
        backdropColor='#a078ff'
        name="Jesus Chacon"
        title="Frontend Developer"
        handle="chjesus"
        status="Online"
        contactText="Contacto"
        avatarUrl="/img/profile.png"
        // iconUrl="/assets/demo/iconpattern.png"
        holo={0.8}
        glare={0.5}
        tiltStrength={12}
        parallax={0}
        radius={8}
        enableTilt
        intro
        showUserInfo
        enableMobileTilt={false}
        theme="dark"
        onContactClick={() => {
          document.getElementById("contact")?.scrollIntoView({
            behavior: "smooth"
          })
        }}
      />
    </div>
  );
}

export default CardProfile;