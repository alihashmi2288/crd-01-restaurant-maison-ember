'use client';

const MenuHeader = () => {
  return (
    <section className="relative min-h-[54vh] flex items-end bg-[#1A1614] overflow-hidden pb-14 pt-32">
      <img
        src="/Food/foodtable.webp"
        alt="Seasonal dishes spread across the dining table at Maison Ember"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(26,22,20,0.55) 0%, rgba(26,22,20,0.86) 100%)',
        }}
      />
      <div className="container relative z-10 mx-auto px-5 md:px-8 max-w-6xl">
        <p className="ember-eyebrow text-[#D49A6A] mb-3">Autumn Dinner Service</p>
        <h1 className="font-display text-4xl md:text-6xl font-medium text-[#F4EFE8] leading-[1.06]">
          Seasonal Menu
        </h1>
        <p className="mt-4 max-w-xl text-base md:text-lg text-[#E7DED3] leading-relaxed">
          Hand-ground spices, live white-oak embers, and small-batch dishes prepared fresh nightly in South Congress.
        </p>
      </div>
    </section>
  );
};

export default MenuHeader;
