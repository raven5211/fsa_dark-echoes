import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState();

  function EpisodeList() {
    return (
      <section className="episodeList">
        <h2>Episodes</h2>
        <ul className="episodeList">
          {episodes.map((episode) => (
            <li key={episode.id} onClick={() => setSelectedEpisode(episode)}>
              {episode.title}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  function SelectedEpisode() {
    if (!selectedEpisode) {
      return (
        <section className="selectedEpisode">
          <h2>Episode Details</h2>
          <p>Please select an episode...</p>
        </section>
      );
    }

    return (
      <section className="selectedEpisode">
        <h2>Episode {selectedEpisode.id}</h2>
        <h3>{selectedEpisode.title}</h3>
        <p>{selectedEpisode.description}</p>
        <button>Watch now</button>
      </section>
    );
  }

  return (
    <app>
      <header>
        <h1>Dark Echoes</h1>
      </header>
      <main>
        <EpisodeList />
        <SelectedEpisode />
      </main>
    </app>
  );
}
