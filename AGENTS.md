# Architecture rules

- Keep mobile entry and Concierge presentation separate from AI/search/payment logic so usability changes cannot change booking behavior.
- Use an explicit entry query for homepage-to-Concierge navigation; the public root must not redirect based on device size.
- Automatic location refresh may use GPS only with existing permission; explicit refresh may request it, so startup does not trigger consent dialogs.
- Route Concierge option taps and recognized spoken/typed choices through one contextual action handler; unavailable operations require a truthful review response, never unhandled events or fabricated completion.
- Keep the TaxVisitStore ledger separate from dashboard aggregates and demo bookings; only explicitly confirmed actual visits enter historical counts, so planned travel cannot masquerade as presence.
