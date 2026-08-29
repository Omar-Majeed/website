import { SectionHeading } from '@/components/ui/SectionHeading';

export function DealsPreview() {
  return (
    <section className="deals section" id="deals" aria-labelledby="deals-title">
      <div className="shell deals__grid">
        <SectionHeading
          eyebrow="The deal board"
          title="Serious feeds. Better deals."
          copy="New offers are being prepared. Follow Philliez or check back soon for the next drop."
          light
        />

        <div className="deal-ticket">
          <div className="deal-ticket__stub">
            <span>Next drop</span>
            <strong className="display">Soon</strong>
          </div>
          <div className="deal-ticket__body">
            <span>Limited-time offer</span>
            <h3 className="display">Something hot is cooking</h3>
            <p>Deals will appear here the moment they go live—without rebuilding the page.</p>
            <a href="#order" className="text-link">Order from today's menu ↗︎</a>
          </div>
        </div>
      </div>
    </section>
  );
}
