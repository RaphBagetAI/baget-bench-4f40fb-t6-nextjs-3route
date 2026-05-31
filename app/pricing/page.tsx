const tiers = [
  {
    name: 'Starter',
    price: '$15/mo',
    features: [
      'Basic deployment pipelines',
      'Release tracking',
      'Email support',
    ],
  },
  {
    name: 'Pro',
    price: '$49/mo',
    features: [
      'All Starter features',
      'Advanced pipeline customization',
      'Priority email & chat support',
      'API access',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Contact us',
    features: [
      'Custom deployment strategies',
      'Dedicated account manager',
      '24/7 support',
      'On-site training',
    ],
  },
];

export default function Pricing() {
  return (
    <section className="max-w-4xl mx-auto">
      <h1 className="text-5xl font-heading font-semibold mb-12">
        Pricing Plans
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {tiers.map(({ name, price, features }) => (
          <div
            key={name}
            className="border border-[#e4e4dc] rounded-none p-8 flex flex-col"
          >
            <h2 className="text-3xl font-heading font-semibold mb-4">
              {name}
            </h2>
            <p className="text-2xl font-semibold mb-8">{price}</p>
            <ul className="flex-1 mb-8 list-disc list-inside space-y-2">
              {features.map((feature) => (
                <li key={feature} className="text-lg">
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="/"
              className="mt-auto inline-block bg-mutedgold text-charcoal font-semibold px-6 py-3 text-center rounded-none hover:bg-opacity-90 transition"
            >
              Get Started
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
