import Header from '@/components/Header'
import Hero from '@/components/sections/Hero'
import Problema from '@/components/sections/Problema'
import Solucao from '@/components/sections/Solucao'
import ComoFunciona from '@/components/sections/ComoFunciona'
import Seguranca from '@/components/sections/Seguranca'
import FAQ from '@/components/sections/FAQ'
import CTAFinal from '@/components/sections/CTAFinal'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Problema />
        <Solucao />
        <ComoFunciona />
        <Seguranca />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </>
  )
}
