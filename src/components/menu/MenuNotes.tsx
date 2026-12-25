import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const MenuNotes = () => {
  return (
    <section className="bg-[#EFE8DD] border-t border-[#E2D9CE] py-16">
      <div className="container mx-auto px-5 md:px-8 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-sm border border-[#E2D9CE] bg-[#FFFDF9] p-8">
            <p className="ember-eyebrow text-[#B86A35] mb-3">Dietary Notes</p>
            <h3 className="font-display text-2xl font-medium text-[#1F1A17] mb-4">
              Allergies &amp; Preparations
            </h3>
            <ul className="space-y-3 text-sm text-[#635851] leading-relaxed">
              <li>
                <strong className="text-[#1F1A17]">Veg:</strong> Prepared without meat or seafood using plant-forward seasonal ingredients.
              </li>
              <li>
                <strong className="text-[#1F1A17]">Hearth-Spiced:</strong> Balanced warmth from house-roasted chilies and whole spices.
              </li>
              <li>
                Please notify your server of any allergies or dietary preferences when reserving — our kitchen happily accommodates.
              </li>
            </ul>
          </div>

          <div className="rounded-sm border border-[#E2D9CE] bg-[#1A1614] p-8 text-[#F4EFE8] flex flex-col justify-between">
            <div>
              <p className="ember-eyebrow text-[#D49A6A] mb-3">Dinner Service</p>
              <h3 className="font-display text-2xl font-medium mb-3">
                Planning an Evening Together?
              </h3>
              <p className="text-sm text-[#C2B7AC] leading-relaxed mb-6">
                Join us Tuesday through Sunday from 5:00 PM to 10:30 PM on South Congress Avenue. Walk-in bar seating is held nightly.
              </p>
            </div>
            <div>
              <Link href="/#connect" className="ember-btn-primary">
                <span>Reserve Your Table</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuNotes;
