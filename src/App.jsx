import FontSizerwidget from "./components/FontSizerwidget";
import TextAlignmentwidget from "./components/TextAlignmentwidget";
import RGBsliderwidget from "./components/RGBsliderwidget";
import Clockwidget from "./components/Clockwidget";
import ColorChangewidget from "./components/ColorChangerwidget";

function App() {
  return (
    <div>
      <FontSizerwidget />
      <br></br>
      <TextAlignmentwidget />
      <br></br>
      <RGBsliderwidget />
      <br></br>
      <Clockwidget />
      <br></br>
      <ColorChangewidget />
      <br></br>
    </div>
  );
}

export default App;
