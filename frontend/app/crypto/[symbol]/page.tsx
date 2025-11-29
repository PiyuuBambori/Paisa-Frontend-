"use client";

import { useParams } from "next/navigation";
import MainDiv from "@/components/maindiv";
import Section1 from "@/components/section1";
import Card2 from "@/components/card2";
import TradingViewChart from "@/components/tradingview";
import TradingViewWidgetSymbolInfo from "@/components/symbol";
import TradingViewTechnical from "@/components/technicalanalysis";
import Ticker from "@/components/ticker";
export default function CryptoSymbolPage() {
  const params = useParams();
  const symbol = (params.symbol as string).toUpperCase();

  return (
    <MainDiv>
      <Section1>
        <Ticker />
        <Card2 containerHeight="400px" containerWidth="700px">
          <TradingViewChart
            symbol={symbol}
            containerHeight="400px"
            containerWidth="650px"
          />
        </Card2>
      </Section1>

      <Section1>
        <Card2 containerHeight="450px" containerWidth="450px">
          <TradingViewWidgetSymbolInfo symbol={symbol} />
        </Card2>

        <Card2 containerHeight="450px" containerWidth="450px">
          <TradingViewTechnical symbol={symbol} />
        </Card2>
      </Section1>
    </MainDiv>
  );
}
