import { useState } from "react";
import { CardsItems } from "./cards";
import CardItem from "./components/card";

function HomeDashboardPage() {
  const [search, setSearch] = useState("");

  const filteredCards = CardsItems.filter((card) =>
    card.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Welcome Home</h1>
        <p className="text-gray-500">Hello mr Haidara 👋</p>

        {/* Search */}
        <input
          type="text"
          placeholder="Search cards..."
          className="mt-3 p-2 rounded-xl border"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredCards.length > 0 ? (
          filteredCards.map((ele) => (
            <CardItem
              key={ele.key}
              card={ele}
              onClick={() => alert(ele.title)}
            />
          ))
        ) : (
          <p className="text-gray-400">No results found</p>
        )}
      </div>
    </div>
  );
}

export default HomeDashboardPage;
