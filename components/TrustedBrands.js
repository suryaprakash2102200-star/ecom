'use client';

export default function TrustedBrands() {
  const brands = [
    {
      name: "SUZIKYME",
      tagline: "NATURAL SAFE WORK",
      icon: "🌿"
    },
    {
      name: "BIONZYME",
      tagline: "STRENGTHEN YOUR BODY",
      icon: "🌱"
    },
    {
      name: "HERBAL CARE",
      tagline: "",
      icon: "🍃"
    },
    {
      name: "EcoLivina",
      tagline: "NATURAL SAFE WORK",
      icon: "🌿"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Our Trusted Brands
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <div key={index} className="bg-green-800 text-white p-6 rounded-lg text-center hover:bg-green-700 transition-colors">
              <div className="text-3xl mb-3">{brand.icon}</div>
              <h3 className="text-lg font-bold mb-2">{brand.name}</h3>
              {brand.tagline && (
                <p className="text-sm text-green-200">{brand.tagline}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
