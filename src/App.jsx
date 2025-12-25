import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
      );
      const data = await res.json();
      setCoins(data);
    };
    fetchData();
  }, []);

  const handlepercentage = () => {
    setCoins([...coins].sort(
      (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
    ));
  };

  const handlemarketcap = () => {
    setCoins([...coins].sort(
      (a, b) => b.market_cap - a.market_cap
    ));
  };

  const handleSearch = (e) => {
    setSearch(e.target.value.toLowerCase());
  };

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search) ||
    coin.symbol.toLowerCase().includes(search)
  );

  return (
    <div>
      <input
        placeholder="search by username or symbol"
        onChange={handleSearch}
      />

      <button onClick={handlemarketcap}>Sort by Mkt Cap</button>
      <button onClick={handlepercentage}>Sort by percentage</button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Symbol</th>
            <th>Current Price</th>
            <th>Market Cap</th>
            <th>Percentage Change</th>
            <th>Total Volume</th>
          </tr>
        </thead>

        <tbody>
          {filteredCoins.map((coin, id) => (
            <tr key={id}>
              <td>{coin.id}</td>
              <td>
                <img style={{ width: "30px" }} src={coin.image} alt={coin.name} />
              </td>
              <td>{coin.name}</td>
              <td>{coin.symbol}</td>
              <td>{coin.current_price}</td>
              <td>{coin.market_cap}</td>
              <td>{coin.price_change_percentage_24h}</td>
              <td>{coin.total_volume}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
