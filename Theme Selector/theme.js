const selector = document.getElementById("themeSelector");

selector.addEventListener("change", function() {
  const selectedTheme = this.value;

  switch (selectedTheme) {
    case "light":
      document.body.style.backgroundColor = "#ffffff";
      document.body.style.color = "#000000";
      break;

    case "dark":
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "#ffffff";
      break;

    case "solarized":
      document.body.style.backgroundColor = "#fdf6e3";
      document.body.style.color = "#657b83";
      break;

    default:
      document.body.style.backgroundColor = "#ffffff";
      document.body.style.color = "#000000";
  }
});
