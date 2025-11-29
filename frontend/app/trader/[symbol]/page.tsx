"use client";

import { useParams } from "next/navigation";
import Chart from "@/components/tradingview";
import Card2 from "@/components/card2";
import MainDiv from "@/components/maindiv";
import Section1 from "@/components/section1";
import Section2 from "@/components/section2";
import Symbol from "@/components/symbol";
import { useEffect, useState } from "react";
import Companyprofile from "@/components/companyprofile";
import Technicalanalysis from "@/components/technicalanalysis";

export default function SymbolPage() {
  const params = useParams();
  const symbol = (params.symbol as string).toUpperCase();

  return (
    <MainDiv>
      <Section2>
        <Section1>
        <Card2 containerHeight="600px" containerWidth="750px">
          <Section2>
            <Symbol symbol={symbol} />
          <Chart symbol={symbol} />
          
          
         </Section2>
        </Card2>
        <Card2 containerHeight="800px" containerWidth="700px">
            <Companyprofile symbol={symbol} />
            <Technicalanalysis symbol={symbol} />
        </Card2>
        </Section1>
        
      </Section2>
    </MainDiv>
  );
}
