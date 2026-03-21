import type { CardsItemsType } from "../cards";

function CardItem({
  card,
  onClick,
}: {
  card: CardsItemsType;
  onClick: () => void;
}) {
  return (
    <div
      key={card.key}
      onClick={onClick}
      className="
      bg-linear-to-br from-amber-100 via-amber-50 to-orange-100
p-6 rounded-3xl shadow-xl min-h-52
flex flex-col justify-between
hover:scale-105 transition duration-300"
    >
      {/* Top */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">{card.icon}</span>
        <h2 className="text-xl font-bold text-gray-800">{card.title}</h2>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed">
        {card.description}
      </p>

      {/* Button */}
      <button className="mt-6 bg-orange-400 hover:bg-orange-500 text-white py-2 rounded-xl text-sm font-medium transition">
        {card.action}
      </button>
    </div>
  );
}

export default CardItem;
