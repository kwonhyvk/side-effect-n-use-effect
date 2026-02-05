import HelloEffect from './components/HelloEffect';
import ToggleMessage from './components/ToggleMessage';
import UpdateTitle from './components/UpdateTitle';
import TimerWithCleanup from './components/TimerWithCleanup';
import ConditionalEffect from './components/ConditionalEffect';
import FetchDataOnMount from './components/FetchDataOnMount';
import FetchDataOnStateChange from './components/FetchDataOnStateChange';
import DebugInfiniteLoop from './components/DebugInfiniteLoop';

function App() {
  return (
    <div className="App">
      <h1>React useEffect Tasks</h1>

      <section>
        <h2>Task 1 — First useEffect</h2>
        <HelloEffect />
      </section>

      <section>
        <h2>Task 2 — Toggle Message</h2>
        <ToggleMessage />
      </section>

      <section>
        <h2>Task 3 — Update Document Title</h2>
        <UpdateTitle />
      </section>

      <section>
        <h2>Task 4 — Timer with Cleanup</h2>
        <TimerWithCleanup />
      </section>

      <section>
        <h2>Task 5 — Conditional useEffect</h2>
        <ConditionalEffect />
      </section>

      <section>
        <h2>Task 6 — Fetch Data on Mount</h2>
        <FetchDataOnMount />
      </section>

      <section>
        <h2>Task 7 — Fetch Data on State Change</h2>
        <FetchDataOnStateChange />
      </section>

      <section>
        <h2>Task 8 — Debug an Infinite Loop</h2>
        <DebugInfiniteLoop />
      </section>
    </div>
  );
}

export default App;