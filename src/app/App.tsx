/* eslint-disable react-refresh/only-export-components */
import SpotlightRootDecorator from "@enact/spotlight/SpotlightRootDecorator";
import ThemeDecorator from "@enact/sandstone/ThemeDecorator";
import Panels, { Header, Panel } from "@enact/sandstone/Panels";
import Button from "@enact/sandstone/Button";
import { useState } from "react";

import "@enact/sandstone/styles/skin.less";

type RouteKey = "home" | "live" | "epg" | "favorites" | "settings" | "diagnostics";

function AppBase() {
  const [route, setRoute] = useState<RouteKey>("home");

  return (
    <Panels>
      <Panel>
        <Header title="webOS IPTV" subtitle="Enact Sandstone foundation" />
        <div style={{ padding: 24, display: "grid", gap: 12, maxWidth: 520 }}>
          <Button onClick={() => setRoute("live")}>Live TV</Button>
          <Button onClick={() => setRoute("epg")}>EPG</Button>
          <Button onClick={() => setRoute("favorites")}>Favorites</Button>
          <Button onClick={() => setRoute("settings")}>Settings</Button>
          <Button onClick={() => setRoute("diagnostics")}>Diagnostics</Button>
          <div style={{ opacity: 0.75, marginTop: 8, fontSize: 14 }}>
            Current route: <strong>{route}</strong>
          </div>
        </div>
      </Panel>
    </Panels>
  );
}

export default SpotlightRootDecorator(ThemeDecorator(AppBase));

