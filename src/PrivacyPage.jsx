import Header from './components/Header.jsx'
import PrivacyContent from './components/PrivacyContent.jsx'
import Footer from './components/Footer.jsx'

export default function PrivacyPage() {
  return (
    <>
      <Header current="privacy" />
      <main>
        <PrivacyContent />
      </main>
      <Footer />
    </>
  )
}
