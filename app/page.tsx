import Header from '@/components/Header'
import ScrollBackground from '@/components/ScrollBackground'
import Hero from '@/components/sections/Hero'
import Cenas from '@/components/sections/Cenas'
import QuemE from '@/components/sections/QuemE'
import Servicos from '@/components/sections/Servicos'
import WASim from '@/components/sections/WASim'
import ParaQuem from '@/components/sections/ParaQuem'
import CTAInterativa from '@/components/sections/CTAInterativa'
import ComoFunciona from '@/components/sections/ComoFunciona'
import BrandPattern from '@/components/sections/BrandPattern'
import FAQ from '@/components/sections/FAQ'
import CTAFinal from '@/components/sections/CTAFinal'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <ScrollBackground />
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Cenas />
        <QuemE />
        <Servicos />
        <WASim />
        <ParaQuem />
        <CTAInterativa />
        <ComoFunciona />
        <BrandPattern />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </>
  )
}
