import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { FiArrowRight } from 'react-icons/fi';

const AboutPage = () => {
  const chefs = [
    {
      name: 'Antoine Beaumont',
      role: 'Executive Chef & Founder',
      bio: 'Trained at Le Cordon Bleu Paris and with three Michelin-starred restaurants, Antoine brings 25 years of culinary mastery to every dish.',
      img: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=400&q=80',
    },
    {
      name: 'Isabelle Moreau',
      role: 'Head Pastry Chef',
      bio: 'Isabelle\'s desserts are edible art. With a background in classical French patisserie, she creates finales that linger in memory.',
      img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&q=80',
    },
    {
      name: 'Marco Silva',
      role: 'Sous Chef',
      bio: 'Marco\'s Mediterranean roots infuse each plate with warmth. His precise technique and bold imagination elevate the entire menu.',
      img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80',
    },
  ];

  const values = [
    { title: 'Seasonal Sourcing', desc: 'We work exclusively with local farmers and artisan producers, embracing seasonal rhythms to deliver the freshest ingredients.' },
    { title: 'Culinary Craft', desc: 'Every dish is a testament to classical technique elevated by modern creativity, balancing tradition with innovation.' },
    { title: 'Warm Hospitality', desc: 'From arrival to farewell, every guest is treated as a cherished friend. Service is never a transaction — it is a ceremony.' },
    { title: 'Sustainability', desc: 'We are committed to ethical practices: zero food waste programs, sustainable packaging and carbon-conscious supply chains.' },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      {/* Hero */}
      <div className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1920&q=80"
            alt="Restaurant interior"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-dark-900" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="section-subtitle">Our Heritage</p>
          <h1 className="section-title">The Story of <em className="text-gold italic">Maison Élara</em></h1>
          <div className="divider-gold mt-4" />
        </div>
      </div>

      {/* Story */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="section-subtitle">Founded 2009</p>
            <h2 className="font-display text-5xl text-cream mb-6 leading-tight">
              A Dream Born<br />in <em className="text-gold italic">Paris</em>
            </h2>
            <div className="w-16 h-px bg-gold mb-8" />
            <div className="space-y-6 text-cream/60 font-body font-light leading-relaxed">
              <p>
                Maison Élara was conceived during a summer evening in the 2nd arrondissement of Paris, 
                where Chef Antoine Beaumont shared a vision with his closest collaborators: to create a 
                restaurant that would stand as a sanctuary of great food and genuine warmth.
              </p>
              <p>
                The name "Élara" — inspired by one of Jupiter's moons — reflects our belief that great 
                cuisine is transcendent, orbiting something greater than the sum of its ingredients.
              </p>
              <p>
                Since opening our doors, we have welcomed over 50,000 guests, earned critical acclaim, 
                and most importantly, become part of the fabric of countless personal stories — 
                first dates, anniversaries, milestones and quiet celebrations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80"
              alt="Restaurant"
              className="w-full aspect-[3/4] object-cover"
            />
            <div className="flex flex-col gap-4 pt-8">
              <img
                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&q=80"
                alt="Food detail"
                className="w-full aspect-square object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1481833761820-0509d3217039?w=400&q=80"
                alt="Dining room"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-dark-800 border-y border-dark-700">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-subtitle">What We Stand For</p>
            <h2 className="section-title">Our <em className="text-gold italic">Values</em></h2>
            <div className="divider-gold mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-dark-900 border border-dark-600 hover:border-gold/30 
                transition-all duration-500 p-8 group">
                <div className="font-display text-4xl text-gold/20 mb-4 group-hover:text-gold/40 transition-colors">
                  0{i + 1}
                </div>
                <h3 className="font-display text-2xl text-cream mb-4">{v.title}</h3>
                <p className="text-cream/50 font-body font-light leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-subtitle">Behind the Stoves</p>
            <h2 className="section-title">Meet the <em className="text-gold italic">Team</em></h2>
            <div className="divider-gold mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chefs.map((chef, i) => (
              <div key={i} className="group text-center">
                <div className="relative overflow-hidden mb-6 mx-auto w-48 h-48">
                  <img
                    src={chef.img}
                    alt={chef.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = `https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=400&q=80`;
                    }}
                  />
                  <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/50 transition-all duration-500" />
                </div>
                <h3 className="font-display text-2xl text-cream mb-1">{chef.name}</h3>
                <p className="font-body font-medium tracking-widest text-xs uppercase text-gold mb-4">{chef.role}</p>
                <p className="text-cream/50 font-body font-light text-sm leading-relaxed max-w-xs mx-auto">{chef.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="py-16 px-6 bg-dark-800 border-t border-dark-700 text-center">
        <p className="text-cream/50 font-body font-light mb-6">
          Ready to experience our story firsthand?
        </p>
        <Link to="/reservation" className="btn-primary inline-flex items-center gap-3">
          Reserve a Table <FiArrowRight />
        </Link>
      </div>

      <Footer />
    </div>
  );
};

export default AboutPage;
