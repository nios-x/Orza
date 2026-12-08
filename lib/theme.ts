export const themeStorageKey = "orza-theme"

/** Runs before paint (see app/layout.tsx) so the stored theme never flashes. */
export const themeScript = `try{if(localStorage.getItem("${themeStorageKey}")==="light")document.documentElement.classList.add("light")}catch(e){}`
