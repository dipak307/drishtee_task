import { useMemo, useState, useCallback } from "react";

import usePopulationData from "../hooks/usePopulationData";
import useDebounce from "../hooks/useDebounce";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import YearCard from "../components/cards/YearCard";
import ComparePanel from "../components/cards/ComparePanel";

import PopulationChart from "../components/chart/PopulationChart";
import ChartToggle from "../components/chart/ChartToggle";

import SearchBar from "../components/search/SearchBar";
import SortSelect from "../components/search/SortSelect";

import Loader from "../components/common/Loader";
import ErrorState from "../components/common/ErrorState";

import { sortData } from "../utils/sortData";
import { useFavorites } from "../context/FavoritesContext";

export default function Dashboard() {
  const { data, loading, error, retry } = usePopulationData();
  const { favorites } = useFavorites();

  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("year-asc");
  const [chartType, setChartType] = useState("line");
  const [selectedYear, setSelectedYear] = useState(null);
  const [compareYears, setCompareYears] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [viewMode, setViewMode] = useState("all");

  const debouncedSearch = useDebounce(search, 300);

  // Filter by search
  const filtered = useMemo(() => {
    return data.filter((item) =>
      item.Year.toString().includes(debouncedSearch)
    );
  }, [data, debouncedSearch]);

  // Sort
  const sorted = useMemo(() => {
    return sortData(filtered, sortType);
  }, [filtered, sortType]);

  // Apply favorite filter if enabled
  const displayedData = useMemo(() => {
  let result = sorted;

  if (viewMode === "favorites") {
    result = result.filter((item) =>
      favorites.includes(item.Year)
    );
  }

  return result;
}, [sorted, favorites, viewMode]);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const handleSelect = useCallback((year) => {
    setSelectedYear(year);

    setCompareYears((prev) => {
      if (prev.includes(year)) return prev;
      if (prev.length < 2) return [...prev, year];
      return [prev[1], year];
    });
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} retry={retry} />;

  return (
    <div className="layout">
      <Navbar toggleSidebar={toggleSidebar} />
      <Sidebar
        isOpen={sidebarOpen}
        setViewMode={setViewMode}
        viewMode={viewMode}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="main">
        {/* <h1 style={{ marginBottom: "10px" }}>
          Population Dashboard
        </h1> */}
          <h1 style={{ marginBottom: "10px" }}>
            {viewMode === "favorites"
              ? "Favorite Years"
              : "Population Dashboard"}
          </h1>
        {/* Controls */}
        <SearchBar value={search} onChange={setSearch} />
        <SortSelect value={sortType} onChange={setSortType} />
        <ChartToggle type={chartType} setType={setChartType} />

        {/* Favorite Toggle */}
        {/* <div style={{ margin: "15px 0" }}>
          <button
            className="button"
            onClick={() =>
              setShowFavoritesOnly((prev) => !prev)
            }
          >
           
          </button>
        </div> */}

        {/* Chart */}
        <PopulationChart
          data={displayedData}
          type={chartType}
          onSelect={handleSelect}
        />

        {/* Compare */}
        <ComparePanel
          year1={compareYears[0]}
          year2={compareYears[1]}
          data={displayedData}
          clearSelection={() => setCompareYears([])}
        />

        {/* Cards */}
        <section className="cards">
          {displayedData.length === 0 ? (
            <p>No data found.</p>
          ) : (
            displayedData.map((item, index) => (
              <YearCard
                key={item.Year}
                item={item}
                previous={displayedData[index - 1]}
                selected={selectedYear === item.Year}
                onClick={() => handleSelect(item.Year)}
              />
            ))
          )}
        </section>
      </main>
    </div>
  );
}