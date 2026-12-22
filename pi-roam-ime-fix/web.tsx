import { defineFacet } from "@earendil-works/pi-roam/v1";
import { pageHold } from "@earendil-works/pi-roam/v1/web";
import { useEffect } from "react";
import { installGuard } from "./guard.ts";

export default defineFacet((_host, self) => {
  pageHold(self, function ImeFix() {
    useEffect(() => installGuard(document), []);
    return null;
  });
});
