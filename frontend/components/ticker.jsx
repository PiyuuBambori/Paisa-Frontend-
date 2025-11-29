// TradingViewWidget.jsx
import React, { useEffect, useRef, memo } from 'react';

function TradingViewWidget() {
  const container = useRef();

  useEffect(
    () => {
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = `
        {
          "symbols": [
            {
              "proName": "NSE:TCS1!",
              "title": "TCS"
            },
            {
              "proName": "FX_IDC:USDINR",
              "title": "INR to USD"
            },
            {
              "proName": "NSE:NIFTY",
              "title": "Nifty"
            },
            {
              "proName": "NSE:TOP100CASE",
              "title": "Top 100"
            },
            {
              "proName": "NASDAQ:AAPL",
              "title": "Apple"
            }
          ],
          "colorTheme": "dark",
          "locale": "en",
          "largeChartUrl": "",
          "isTransparent": false,
          "showSymbolLogo": true,
          "displayMode": "adaptive"
        }`;
      container.current.appendChild(script);
    },
    []
  );

  return (
    <div className="tradingview-widget-container" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
}

export default memo(TradingViewWidget);
