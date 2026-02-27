"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScheduleTable from "@/components/ScheduleTable";
import AdzanReminder from "@/components/AdzanReminder";

export default function Home() {
  const [city, setCity] = useState("Jakarta");
  const [scheduleData, setScheduleData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Function to fetch data from Aladhan API
  const fetchJadwal = useCallback(async (selectedCity) => {
    setIsLoading(true);
    try {
      // 1447 H is around 2026 M. Change to 1446 for 2025. 
      // Aladhan allows fetching by hijri month & year.
      // Month 9 is Ramadan.
      const response = await fetch(`https://api.aladhan.com/v1/hijriCalendarByCity?city=${selectedCity}&country=Indonesia&method=20&month=9&year=1447`);
      const result = await response.json();

      if (result.code === 200) {
        setScheduleData(result.data);
      } else {
        setScheduleData([]);
        console.error("Failed to fetch data", result.status);
      }
    } catch (error) {
      console.error("Error fetching jadwal:", error);
      setScheduleData([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Load saved city from local storage
    const saved = localStorage.getItem("selectedCity");
    const initialCity = saved ? saved : "Jakarta";
    setCity(initialCity);
    fetchJadwal(initialCity);
  }, [fetchJadwal]);

  const handleCityClick = () => {
    // A simple prompt for now, can be upgraded to a modal
    const newCity = prompt("Masukkan kota di Indonesia:", city);
    if (newCity && newCity.trim() !== "") {
      const trimmedCity = newCity.trim();
      setCity(trimmedCity);
      localStorage.setItem("selectedCity", trimmedCity);
      fetchJadwal(trimmedCity);
    }
  };

  return (
    <>
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Hero city={city} onCityClick={handleCityClick} />
        {!isLoading && scheduleData.length > 0 && (
          <AdzanReminder scheduleData={scheduleData} />
        )}
        <ScheduleTable data={scheduleData} isLoading={isLoading} city={city} />
      </main>
    </>
  );
}
