export default function Docs() {
  return (
    <article className="max-w-3xl mx-auto">
      <h1 className="text-5xl font-heading font-semibold mb-8">
        Getting Started with Shipyard
      </h1>
      <p className="text-lg mb-6">
        Shipyard is designed to accelerate your deployment cycles with a
        developer-friendly toolbox that integrates seamlessly with your existing
        workflows.
      </p>

      <h2 className="text-3xl font-heading font-semibold mb-4">
        Step 1: Connect Your Repository
      </h2>
      <p className="mb-6">
        Begin by linking your Git repository to Shipyard. This enables
        automated tracking and deployment actions for your code.
      </p>

      <h2 className="text-3xl font-heading font-semibold mb-4">
        Step 2: Configure Pipelines
      </h2>
      <p className="mb-6">
        Create deployment pipelines tailored to your project’s needs. Use our
        intuitive interface to customize triggers, build steps, and rollback
        strategies.
      </p>

      <h2 className="text-3xl font-heading font-semibold mb-4">
        Step 3: Monitor and Deploy
      </h2>
      <p className="mb-6">
        Track deployments in real-time and gain insights from deployment
        metrics. Ready to ship? Trigger your deployment and watch your changes
        go live.
      </p>

      <hr className="my-12" />

      <p className="italic text-charcoal">
        Need help? Reach out to our support team anytime at{' '}
        <a href="mailto:support@bench.com" className="underline">
          support@bench.com
        </a>
        .
      </p>
    </article>
  );
}
