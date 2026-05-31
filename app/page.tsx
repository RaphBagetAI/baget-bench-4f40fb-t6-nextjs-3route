export default function Home() {
  return (
    <section className="max-w-3xl mx-auto">
      <h1 className="text-5xl font-heading font-semibold leading-tight mb-6">
        Shipyard: Navigate Your Code Releases with Confidence
      </h1>
      <p className="text-lg mb-8">
        Shipyard is the developer’s command center for seamless, reliable, and
        lightning-fast deployment pipelines. Simplify complex workflows, track
        every release, and ship with confidence.
      </p>

      <a
        href="/pricing"
        className="inline-block bg-mutedgold text-charcoal font-semibold px-8 py-4 text-lg rounded-none hover:bg-opacity-90 transition"
      >
        View Pricing Plans
      </a>

      <hr className="my-16" />

      <section>
        <h2 className="text-3xl font-heading font-semibold mb-4">
          Why Choose Shipyard?
        </h2>
        <ul className="list-disc list-inside space-y-4 text-lg">
          <li>Deploy faster with streamlined pipelines</li>
          <li>Track releases and rollbacks easily</li>
          <li>Integrate with your existing developer tools</li>
          <li>Understand deployment metrics at a glance</li>
          <li>Reliable and secure – built for developers</li>
        </ul>
      </section>

      <hr className="my-16" />

      <blockquote className="border-l-4 border-mutedgold pl-6 italic text-lg text-charcoal">
        “Shipyard transformed our deployment process, saving time and reducing
        errors across the board.” – Senior Engineer, Tech Startup
      </blockquote>
    </section>
  );
}
