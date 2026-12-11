# Runtime verification gate
Disposable CI only. Checks business reference row locking, denial of principal mutation, platform visibility and general runtime role membership. A failing gate is expected if the draft policies cannot support row locking. Do not activate or weaken RLS to bypass the gate. This is not full authentication acceptance.
