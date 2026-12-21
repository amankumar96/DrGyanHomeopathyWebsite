import Disclaimer from "@/components/Disclaimer";

export const metadata = {
  title: "Classical Homeopathy | Dr Gyan Homeopathy",
  description:
    "What classical homeopathy means, and how Dr. Gyanesh Sharma applies its core principles at Dr Gyan Homeopathy in Vaishali, Ghaziabad.",
  alternates: { canonical: "/classic-homeopathy" },
  openGraph: {
    title: "Classical Homeopathy | Dr Gyan Homeopathy",
    description:
      "What classical homeopathy means, and how Dr. Gyanesh Sharma applies its core principles at Dr Gyan Homeopathy in Vaishali, Ghaziabad.",
    images: [{ url: "/images/hero-bg-minimal.png" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function ClassicHomeopathyPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 md:px-6">
      <h1 className="font-heading text-3xl font-semibold text-forest-800 md:text-4xl">
        Classical Homeopathy
      </h1>

      <div className="mt-6 space-y-4 text-ink/85">
        <p>
          Classical homeopathy refers to the original approach laid out by Samuel Hahnemann in
          the late 18th century, and it&apos;s the approach Dr. Gyanesh Sharma practises at Dr
          Gyan Homeopathy. Rather than matching a named disease to a fixed medicine, it looks at
          the patient as a whole — physical symptoms, mental and emotional state, lifestyle, and
          personal history together — to arrive at an individualised choice of remedy.
        </p>

        <p>
          A few principles define this approach:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            <span className="font-medium text-forest-800">Individualisation.</span> Two people
            with the same named condition may be prescribed different remedies, because the
            complete symptom picture — not just the diagnosis — guides the choice.
          </li>
          <li>
            <span className="font-medium text-forest-800">Single remedy.</span> Classical
            practice favours one carefully selected medicine at a time over fixed combination
            formulas, so its effect can be observed clearly before any next step.
          </li>
          <li>
            <span className="font-medium text-forest-800">Minimum dose.</span> Remedies are given
            in the lowest dose considered sufficient, reviewed and adjusted at follow-up visits
            based on the patient&apos;s response.
          </li>
          <li>
            <span className="font-medium text-forest-800">Case-taking in depth.</span> A classical
            consultation usually involves a detailed conversation — not just about the presenting
            complaint, but about sleep, appetite, temperament, and other patterns — which is why
            first visits typically take longer than routine check-ups.
          </li>
        </ul>

        <p>
          At Dr Gyan Homeopathy, this approach is offered alongside — not instead of — conventional
          medical care. Patients are always encouraged to continue any prescribed medication and
          consult their doctor before making changes to existing treatment. Homeopathic
          consultations here cover children&apos;s and infant health, hair and skin conditions,
          lifestyle-related concerns, seasonal infections, and general wellness, based on this
          same individualised, classical method.
        </p>
      </div>

      <div className="mt-12">
        <Disclaimer />
      </div>
    </section>
  );
}
