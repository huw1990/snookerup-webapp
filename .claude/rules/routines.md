---
paths:
  - "infrastructure/routine-db-import/**/*.json"
---

# Rules for Changing Routines

- Ensure conformance with the provided schema. If changes are made that break the schema, make sure the schema is also updated as part of the same fix.
- Avoid duplicating a largely similar routine, use variations instead, e.g. if there are two similar routines that differ only in the number of reds, set that as a variation.
- Consider not just whether a routine naturally has certain variation, but whether it makes sense to allow a particular variation.
- When adding a new variation, consider a sensible default, e.g. when adding a restriction in the part of the table the player is allowed in, we used "stayOnOneSideOfTable", i.e. where this value not being present on a score implies the entire table can be used. If the variation was instead named "allowedUseOfFullTable", any previous scores added for this routine before this variation was made, would appear to implicitly not allow the full table to be used, which wouldn't be correct.