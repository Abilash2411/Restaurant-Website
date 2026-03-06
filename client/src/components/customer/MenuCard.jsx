import React from 'react';

const FALLBACK_IMAGES = {
  'Starter': 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&q=80',
  'Main Course': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
  'Dessert': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80',
  'Drinks': 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80',
};

const MenuCard = ({ item }) => {
  const imageUrl = item.image 
    ? `${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${item.image}`
    : FALLBACK_IMAGES[item.category] || FALLBACK_IMAGES['Main Course'];

  const categoryColors = {
    'Starter': 'text-emerald-400',
    'Main Course': 'text-gold',
    'Dessert': 'text-pink-400',
    'Drinks': 'text-blue-400',
  };

  return (
    <div className="card-menu group cursor-default">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={imageUrl}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.target.src = FALLBACK_IMAGES[item.category] || FALLBACK_IMAGES['Main Course'];
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-0 
          group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-3 left-3">
          <span className={`font-body font-medium tracking-widest text-xs uppercase px-2 py-1
            bg-dark-900/80 backdrop-blur-sm ${categoryColors[item.category] || 'text-gold'}`}>
            {item.category}
          </span>
        </div>
        {item.featured && (
          <div className="absolute top-3 right-3">
            <span className="font-body text-xs tracking-widest uppercase px-2 py-1 bg-gold text-dark-900">
              Featured
            </span>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-display text-xl text-cream leading-tight">{item.name}</h3>
          <span className="font-display text-xl text-gold ml-4 shrink-0">
            ${parseFloat(item.price).toFixed(2)}
          </span>
        </div>
        <p className="text-cream/50 font-body font-light text-sm leading-relaxed line-clamp-2">
          {item.description}
        </p>
      </div>
    </div>
  );
};

export default MenuCard;
