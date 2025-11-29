"use client";
import { useEffect, useState } from "react";
import MainDiv from "@/components/maindiv";
import Section1 from "@/components/section1";
import Card2 from "@/components/card2";
import CryptoSearchBar from "@/components/searchbarc";
import TradingViewWidget from "@/components/tradingview";
import TradingViewHotlist from "@/components/hotlist";
import Ticker from "@/components/ticker";


export default function Crypto() {
  const [score, setScore] = useState<number | null>(null);
  const [explanation, setExplanation] = useState("Analyzing portfolio...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("http://localhost:5000/crypto/portfolio/analyse");
        const data = await res.json();

        setScore(data.score);
        setExplanation(data.explanation);
      } catch {
        setExplanation("Unable to analyze crypto portfolio.");
      }
      setLoading(false);
    };

    load();
  }, []);
  return (
    <MainDiv>
      <Ticker/>
      {/* 🔍 Search */}
      <CryptoSearchBar />

      <Section1>
        <Card2 containerHeight="400px" containerWidth="700px">
          <TradingViewWidget
            symbol="BTCUSD"
            containerHeight="400px"
            containerWidth="650px"
          />
        </Card2>
      </Section1>

      <Section1>
        <Card2 containerHeight="500px" containerWidth="450px">
          <TradingViewHotlist />
        </Card2>

        <Card2 containerHeight="500px" containerWidth="450px">
          <div className="w-full p-4 flex flex-col gap-3">
      <h2 className="text-lg font-semibold text-white">Crypto Portfolio Analyzer</h2>

      <div className="text-white text-xl font-bold">
        Score: {loading ? "..." : score}
      </div>

      <div className="bg-[#1e1e1e] p-4 rounded-lg text-gray-300 text-sm leading-6">
        {loading ? "Analyzing with AI..." : explanation}
      </div>
    </div>
        </Card2>
      </Section1>

    </MainDiv>
  );
}
