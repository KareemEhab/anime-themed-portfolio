"use client";
import { switchCast, useCast } from "@/lib/cast";
import { useFoundForms, usePlayedGames } from "@/lib/progress";
import { useTheme } from "@/lib/theme-store";
import { countOpen, hasAllSix } from "@/lib/world-list";
import { OPEN_THEMES, SECRET_THEME, THEMES, type ThemeId } from "@/themes/registry";

/** One mark per open world, filled in when that world is done. */
function Marks({ done }: { done: readonly ThemeId[] }) {
  return (
    <span className="quest-marks" aria-hidden="true">
      {OPEN_THEMES.map((id) => <span key={id} data-done={done.includes(id) || undefined} />)}
    </span>
  );
}

/** Under the photo: tells visitors that the six forms lead somewhere. */
export function FormQuest() {
  const theme = useTheme();
  const forms = useFoundForms();
  if (theme === SECRET_THEME) return null;
  return (
    <p className="quest quest-forms">
      <Marks done={forms} />
      <span>
        {hasAllSix(forms)
          ? "The hidden seventh world is open. Look in Change world."
          : `Forms found: ${countOpen(forms)} of 6. Transform me in every world and a hidden seventh one opens.`}
      </span>
    </p>
  );
}

/** Under the game: the way to the second characters, then the switch between the two. */
export function GameQuest() {
  const theme = useTheme();
  const games = usePlayedGames();
  const { open, second } = useCast();
  const [first, other] = THEMES[theme].cast;
  return (
    <div className="quest quest-games">
      <Marks done={games} />
      <p role="status">
        {open
          ? `You played all six games, so every world has a second character now. Here it's ${other}.`
          : `Games played: ${countOpen(games)} of 6. Play the one in every world and someone new will join you.`}
      </p>
      {open && (
        <button type="button" className="btn" onClick={() => switchCast(!second)}>
          Switch to {second ? first : other}
        </button>
      )}
    </div>
  );
}
