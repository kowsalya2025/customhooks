// src/App.jsx
import React from "react";

// ✅ Import all examples (must exist inside src/components/)
import CounterExample1 from "./components/CounterExample1";
import CounterExample2 from "./components/CounterExample2";
import ToggleExample1 from "./components/ToggleExample1";
import ToggleExample2 from "./components/ToggleExample2";
import LocalStorageExample1 from "./components/LocalStorageExample1";
import LocalStorageExample2 from "./components/LocalStorageExample2";
import FetchExample1 from "./components/FetchExample1";
import FetchExample2 from "./components/FetchExample2";
import InputExample1 from "./components/InputExample1";
import InputExample2 from "./components/InputExample2";

import UseDebounceExample1 from "./components/UseDebounceExample1";
import UseDebounceExample2 from "./components/UseDebounceExample2";
import UseHoverExample1 from "./components/UseHoverExample1";
import UseHoverExample2 from "./components/UseHoverExample2";
import UseClipboardExample1 from "./components/UseClipboardExample1";
import UseClipboardExample2 from "./components/UseClipboardExample2";
import UseMediaQueryExample1 from "./components/UseMediaQueryExample1";
import UseMediaQueryExample2 from "./components/UseMediaQueryExample2";
import UseGeolocationExample1 from "./components/UseGeolocationExample1";
import UseGeolocationExample2 from "./components/UseGeolocationExample2";

import UseTitleExample1 from "./components/UseTitleExample1";
import UseTitleExample2 from "./components/UseTitleExample2";
import UseTimeoutExample1 from "./components/UseTimeoutExample1";
import UseTimeoutExample2 from "./components/UseTimeoutExample2";
import UseThemeExample1 from "./components/UseThemeExample1";
import UseThemeExample2 from "./components/UseThemeExample2";
import UsePreviousExample1 from "./components/UsePreviousExample1";
import UsePreviousExample2 from "./components/UsePreviousExample2";
import UseOnlineStatusExample1 from "./components/UseOnlineStatusExample1";
import UseOnlineStatusExample2 from "./components/UseOnlineStatusExample2";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>⚡ Custom Hooks Playground</h1>

      {/* 1) useCounter */}
      <h2>1️⃣ useCounter</h2>
      <CounterExample1 />
      <CounterExample2 />

      {/* 2) useToggle */}
      <h2>2️⃣ useToggle</h2>
      <ToggleExample1 />
      <ToggleExample2 />

      {/* 3) useLocalStorage */}
      <h2>3️⃣ useLocalStorage</h2>
      <LocalStorageExample1 />
      <LocalStorageExample2 />

      {/* 4) useFetch */}
      <h2>4️⃣ useFetch</h2>
      <FetchExample1 />
      <FetchExample2 />

      {/* 5) useInput */}
      <h2>5️⃣ useInput</h2>
      <InputExample1 />
      <InputExample2 />

      {/* 6) useDebounce */}
      <h2>6️⃣ useDebounce</h2>
      <UseDebounceExample1 />
      <UseDebounceExample2 />

      {/* 7) useHover */}
      <h2>7️⃣ useHover</h2>
      <UseHoverExample1 />
      <UseHoverExample2 />

      {/* 8) useClipboard */}
      <h2>8️⃣ useClipboard</h2>
      <UseClipboardExample1 />
      <UseClipboardExample2 />

      {/* 9) useMediaQuery */}
      <h2>9️⃣ useMediaQuery</h2>
      <UseMediaQueryExample1 />
      <UseMediaQueryExample2 />

      {/* 10) useGeolocation */}
      <h2>🔟 useGeolocation</h2>
      <UseGeolocationExample1 />
      <UseGeolocationExample2 />

      {/* 11) useTitle */}
      <h2>1️⃣1️⃣ useTitle</h2>
      <UseTitleExample1 />
      <UseTitleExample2 />

      {/* 12) useTimeout */}
      <h2>1️⃣2️⃣ useTimeout</h2>
      <UseTimeoutExample1 />
      <UseTimeoutExample2 />

      {/* 13) useTheme */}
      <h2>1️⃣3️⃣ useTheme</h2>
      <UseThemeExample1 />
      <UseThemeExample2 />

      {/* 14) usePrevious */}
      <h2>1️⃣4️⃣ usePrevious</h2>
      <UsePreviousExample1 />
      <UsePreviousExample2 />

      {/* 15) useOnlineStatus */}
      <h2>1️⃣5️⃣ useOnlineStatus</h2>
      <UseOnlineStatusExample1 />
      <UseOnlineStatusExample2 />
    </div>
  );
}

export default App;

