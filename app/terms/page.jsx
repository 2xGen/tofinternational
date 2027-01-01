import Link from 'next/link';

export const metadata = {
  title: 'Terms and conditions - TOF Sports',
  description:
    'Terms for using the TOF Sports International website, TOF Coach checkout and related services.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white px-4 pb-20 pt-28 text-tof-indigo">
      <article className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tof-indigo/60">
          TOF Sports International
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-tof-indigo md:text-5xl">
          Terms and conditions
        </h1>
        <div className="mt-8 space-y-8 text-base leading-relaxed text-tof-indigo/80 md:text-lg md:leading-8">
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-tof-indigo">1. Who we are</h2>
            <p>
              This website is operated by TOFSports B.V., M. van Nispenstraat 16, 3201 KC
              Spijkenisse, The Netherlands.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>KVK: 42245814</li>
              <li>VAT: NL870379434B01</li>
              <li>IBAN: NL02BUNQ2223949584</li>
              <li>
                Email:{' '}
                <a href="mailto:info@tofsports.nl" className="font-semibold text-tof-indigo underline underline-offset-2">
                  info@tofsports.nl
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-tof-indigo">2. Interest forms</h2>
            <p>
              Registering your interest on this website is a request to be kept informed. It is not
              an order, and it is not a contract for products, licences or services.
            </p>
            <p>By submitting an interest or contact form, you agree that:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                TOF Sports may use the name, email address, country, role and other details you
                provide to contact you about international availability and opportunities to work
                with TOF Sports.
              </li>
              <li>
                Those details are handled as described in the{' '}
                <Link href="/privacy" className="font-semibold text-tof-indigo underline underline-offset-2">
                  privacy policy
                </Link>
                .
              </li>
              <li>
                You can ask us to stop contacting you, or to delete these details, by emailing{' '}
                <a href="mailto:info@tofsports.nl" className="font-semibold text-tof-indigo underline underline-offset-2">
                  info@tofsports.nl
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-tof-indigo">
              3. TOF Coach licence and payment
            </h2>
            <p>
              TOF Coach is a personal yearly coaching licence for individual coaches. The current
              price is $120 per year, billed annually, unless a different price is shown at
              checkout.
            </p>
            <p>By starting checkout and accepting these terms, you agree that:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                You provide a correct name, email address and phone number, and you are authorised
                to use the payment method.
              </li>
              <li>
                Payment is processed by Stripe. We do not store full card details on this website.
              </li>
              <li>
                After successful payment, a contract for the TOF Coach yearly licence is formed
                between you and TOFSports B.V.
              </li>
              <li>
                The licence is personal. It may not be shared with other coaches. Clubs and
                federations need a separate organisation licence.
              </li>
              <li>
                We store the checkout details needed to confirm payment, send your confirmation
                email and activate the licence.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-tof-indigo">4. App account and access</h2>
            <p>
              After payment, you create your account at{' '}
              <a
                href="https://tofsports.app/register"
                className="font-semibold text-tof-indigo underline underline-offset-2"
              >
                tofsports.app/register
              </a>
              . Use the same email address you paid with. We use that email to match your payment
              and activate full TOF Coach access.
            </p>
            <p>
              Access to the coaching app, video library and related digital tools is provided for
              the paid licence period. We may suspend access if payment fails, is reversed, or if
              the licence is misused.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-tof-indigo">5. Club and federation licences</h2>
            <p>
              TOF Club and TOF Federation are organisation licences. Prices, implementation and
              extra services for those licences are agreed separately and are not completed through
              the TOF Coach checkout.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-tof-indigo">6. Contact</h2>
            <p>
              Questions about these terms, a payment or your licence can be sent to{' '}
              <a href="mailto:info@tofsports.nl" className="font-semibold text-tof-indigo underline underline-offset-2">
                info@tofsports.nl
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
