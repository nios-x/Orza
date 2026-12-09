export const themeStorageKey = "orza-theme"

/** Runs before paint (see app/layout.tsx) so the stored theme never flashes. */
export const themeScript = `try{if(localStorage.getItem("${themeStorageKey}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`
