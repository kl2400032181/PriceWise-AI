
function Benefits() {
  const benefits = [
    {
      icon: '🔍',
      title: 'Compare Prices',
      description: 'Compare product prices across different retailers.',
    },
    {
      icon: '📉',
      title: 'Track Price History',
      description: 'Understand price movements before purchasing.',
    },
    {
      icon: '🤖',
      title: 'AI Shopping Assistant',
      description: 'Get intelligent product recommendations.',
    },
    {
      icon: '🔔',
      title: 'Price Alerts',
      description: 'Stay informed when prices reach your target.',
    },
  ]

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
            Why PriceWise AI?
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            Everything you need to shop smarter
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-purple-500/40"
            >
              <div className="mb-4 text-3xl">
                {benefit.icon}
              </div>

              <h3 className="mb-2 text-lg font-semibold">
                {benefit.title}
              </h3>

              <p className="text-sm leading-6 text-gray-400">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Benefits
