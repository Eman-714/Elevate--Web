// import React, { useState } from 'react';
// import { Screen } from './types';
// import { UI } from './uiTheme';
// import Login from './components/Login';
// import Results from './components/Result';
// import PureCodeScreen from './components/PureCodeScreen';
// import VibeCodeScreen from './components/VibeCodeScreen';
// import ExperienceCodeScreen from './components/ExperienceCodeScreen';

// export default function App() {
//   const [currentScreen, setCurrentScreen] = useState<Screen>('login');

//   const navigateTo = (screen: Screen) => {
//     setCurrentScreen(screen);
//   };

//   return (
//     <div className={`${UI.appBg} font-sans selection:bg-[#2f6bff]/30`}>
//       {currentScreen === 'login' && <Login onLogin={() => navigateTo('pure')} />}

//       {currentScreen === 'pure' && (
//         <PureCodeScreen onNext={() => navigateTo('vibe')} />
//       )}

//       {currentScreen === 'vibe' && (
//         <VibeCodeScreen onNext={() => navigateTo('experience')} />
//       )}

//       {currentScreen === 'experience' && (
//         <ExperienceCodeScreen onNext={() => navigateTo('results')} />
//       )}

//       {currentScreen === 'results' && (
//         <Results onRestart={() => navigateTo('login')} />
//       )}
//     </div>
//   );
// }

import React, { useState } from "react";
import { Screen, TestResults } from "./types";
import { UI } from "./uiTheme";
import Login from "./components/Login";
import Results from "./components/Result";
import PureCodeScreen from "./components/PureCodeScreen";
import VibeCodeScreen from "./components/VibeCodeScreen";
import ExperienceCodeScreen from "./components/ExperienceCodeScreen";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login");
  const [testResults, setTestResults] = useState<TestResults | null>(null); // ✅ store results

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  return (
    <div className={`${UI.appBg} font-sans selection:bg-[#2f6bff]/30`}>
      {currentScreen === "login" && (
        <Login onLogin={() => navigateTo("pure")} />
      )}

      {currentScreen === "pure" && (
        <PureCodeScreen
          onComplete={(results) => {
            // ✅ Submit Test
            setTestResults(results);
            navigateTo("results");
          }}
          onQuit={(results) => {
            // ✅ Quit Test
            setTestResults(results);
            navigateTo("results");
          }}
        />
      )}

      {currentScreen === "vibe" && (
        <VibeCodeScreen onNext={() => navigateTo("experience")} />
      )}

      {currentScreen === "experience" && (
        <ExperienceCodeScreen onNext={() => navigateTo("results")} />
      )}

      {currentScreen === "results" && testResults && (
        <Results
          results={testResults} // ✅ pass results to Result page
          onNext={() => navigateTo("vibe")}
        />
      )}
    </div>
  );
}
