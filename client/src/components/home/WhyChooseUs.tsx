import { useFadeUpStagger } from '@/animations/gsap/useScrollGsap';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function WhyChooseUs() {
  const ref = useFadeUpStagger<HTMLDivElement>('.why-item');

  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="why-choose-heading">
      <div ref={ref} className="mx-auto max-w-4xl px-6 text-center lg:px-12">
        <div className="why-item">
          <SectionHeading title="Why Choose Us?" />
        </div>

        <div className="why-item mt-8 space-y-6 text-base leading-relaxed text-brand-gray-mid md:text-lg">
          <p>
            We guarantee the highest quality service to suit your budget needs. As a family run
            business with over 20 years' experience in the industry we have built up a diverse
            portfolio of more than 550 completed projects. We pride ourselves on quality, attention
            to detail and client satisfaction. With our team of highly trained tradesmen we always
            go above and beyond the brief to make each and every client happy.
          </p>
          <p className="font-medium text-brand-black">
            How many times has your building professional charged extra to redo work that just
            wasn't done correctly? Getting the Job done is not enough for us! It's about getting the
            job done right… the first time.
          </p>
        </div>
      </div>
    </section>
  );
}
