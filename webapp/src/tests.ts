import "./markdown.test";
import "./learning.test";
import "./graph-data.test";
import "./node-panel-data.test";
import { test } from "node:test";
import assert from "node:assert/strict";
import { overviewPositions } from "./layout";

test("placement ignores domain ordering and responds to relationship strength", () => {
  const ids = ["a","b","c"];
  const link = {s:"a", t:"b"};
  const positions = overviewPositions(ids, [link]);
  assert.deepEqual(positions, overviewPositions([...ids].reverse(), [link]));
  assert.notDeepEqual(positions, overviewPositions(ids, []));
  assert.notDeepEqual(positions, overviewPositions(ids, [{...link,type:"USES"}]));
});
