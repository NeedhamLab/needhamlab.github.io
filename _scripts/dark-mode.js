/*
  dark mode is turned off: always show the light theme.
*/

{
  document.documentElement.dataset.dark = "false";
  window.localStorage.removeItem("dark-mode");
}
