import { clients } from '../clientsData.js'
import { ClientCard } from './Clients.jsx'
import Container from './ui/Container.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import { PreviewCard, previews } from './WorkPreview.jsx'

const preview = previews.find(({ name }) => name === 'MBA Safar')
const client = clients.find(({ name }) => name === 'MBA Safar')

export default function MbaSafarExample() {
  return (
    <section id="example">
      <Reveal>
        <Container className="grid gap-7 pb-16 md:grid-cols-2 md:gap-12 md:pb-[120px]">
          <div className="flex flex-col gap-3.5 self-center md:gap-5">
            <SectionHeading eyebrow="An example of our work">MBA Safar</SectionHeading>
            <p className="text-[16px] leading-[1.6] text-body md:text-[17px]">
              MBA Safar is an MBA coaching brand. We built its course platform, with online payments
              and a dashboard for every student.
            </p>
            <div className="mt-2.5 md:mt-3">
              <ClientCard {...client} />
            </div>
          </div>
          <div className="self-center">
            <PreviewCard {...preview} />
          </div>
        </Container>
      </Reveal>
    </section>
  )
}
