import today from "../data/today.json";

import { PowerSchedule } from "../components/PowerSchedule/PowerSchedule";
import { PowerHeader } from "../components/PowerSchedule/PowerHeader";

import './App.css';

export default function App() {
  return (
    <main>
      <PowerHeader />
      <PowerSchedule {...today} />
    </main>
  );
}
