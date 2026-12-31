# Guest room view

## Reference

- Live entry: [InnSight guest arrival](https://innsight.keyset.in/guest), fetched 2026-12-31. The public page opens on its arrival introduction; the supplied screenshots show the entered Room 201 state.
- Supplied desktop screenshots: full suite 2D and 3D views, including the bedroom, connected washroom, amenity markers, guest rail, view selector, and report bar.

## Visual system

The screenshots use a pale blue guest rail against a deep blue teal room canvas. The selected room action and selected view use a bright sky blue. Room labels and action links use a warm ivory gold accent. The project already provides these tones through its Ice Blue theme; values below are visual estimates from the screenshots.

| Role | Reference value | Project token |
| --- | --- | --- |
| Guest rail | `#EAF7FF` | `--hotel-nav-bg` |
| Active control | `#78C6FF` | `--accent-strong` |
| Main room field | `#102432` | room canvas / plan background |
| Room label | `#F2D1A1` | room title accent |
| Body UI | Manrope | `Manrope Variable` |
| Hotel wordmark | Cormorant Garamond | `--serif` |

## Layout and behavior

- Keep a fixed left guest rail, about 17% of desktop width, with room services and stay actions.
- Let the room occupy the remaining viewport. Keep 2D/3D controls at the upper right and the full suite, bedroom, and washroom selector beside them.
- Use a compact room number and floor label above “Step inside” and marker controls.
- Anchor the amenities selector and report action at the lower center of the room field.
- Keep the 3D cutaway, 2D floor plan, amenity positions, and issue reporting bound to the guest room data.

The exact 3D geometry and furniture remain an implementation approximation of the screenshots; the existing interactive Three.js room scene is retained.
