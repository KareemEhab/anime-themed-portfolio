"use client";
import { createWorldList } from "./world-list";

const forms = createWorldList("kh-forms");
const games = createWorldList("kh-games");

/** Worlds where the visitor has seen Kareem's other form. All six open the hidden world. */
export const markFormFound = forms.add;
export const getFoundForms = forms.get;
export const useFoundForms = forms.useList;

/** Worlds whose game was played. All six bring a second character to every world. */
export const markGamePlayed = games.add;
export const getPlayedGames = games.get;
export const usePlayedGames = games.useList;
