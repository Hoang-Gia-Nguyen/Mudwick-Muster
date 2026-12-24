# The living district

The district advances after every run, including unsuccessful attempts and permanent deaths. Real time, reloads, previews and reading the newspaper never advance it.

## Shared ferry dispute

This example defines a proposed integration test for [milestone 1](roadmap.md). It is a small slice of the rules, not a mandatory plot for later runs.

**Opening.** The guild wants the ferry. A ferry operator wants to keep the crossing independent. A witness can stop the seizure. Start with the operator, a guild inspector and a dock clerk as selectable citizens. A smuggler is the fourth resident. Use the customs house and tavern as leads. The example follows the customs route in [run rules](rules.md).

| Observable result | Pay the witness’s price | Refuse the price |
| --- | --- | --- |
| Private knowledge | Operator owes a favor to the witness | Operator declined the deal |
| Public outcome | Witness testifies and the ferry stays independent | Guild takes over the ferry |
| Newspaper | Ferry crew keeps its charter | Guild takes control of the crossing |
| Later opportunity | Inspector can challenge the charter | Smuggler can open a rival crossing |
| Shared earlier effect | The crew’s fines remain cleared | The crew’s fines remain cleared |

Both histories can offer the inspector, clerk and smuggler with different jobs. At minimum one later **playable choice** must differ. A headline change alone fails this test. Nobody learns the private price through the newspaper. A future character needs a witness, record or discovery to learn it.

## Proposed update order

1. Resolve only the active goal. Apply the final choice, deaths and surviving traits. Give the ending a unique run ID.
2. Apply each consequence once. Link a public change to its earlier cause internally. Keep private facts separate from public descriptions.
3. Let eligible residents pursue their legacies and factions act on a contested place. Progress an ignored dispute where possible. Recheck each claim against earlier changes. A dead official cannot sign a new charter.
4. Fill necessary vacancies. A newcomer may inherit an office, property or documented debt. They cannot inherit the former holder’s personal memories.
5. Add newly earned content to discovery history. Recalculate which version fits current circumstances. A banned practitioner may still appear as a fugitive.
6. Select three distinct living citizens with different goals and at least two viable leads each. Favor local ties, add a newcomer if needed and reserve at most one place for a rare returning survivor with a significant new problem.
7. Publish the public consequences, save the issue, roster and updated district together and mark the run settled. A repeated request must return the same result.

## Keeping the district interesting

Start with a small number of active disputes. Track who controls a location, who benefits, who owes a favor and who knows enough to act. Retire a resolved dispute until a relevant fact changes. A change of names alone does not justify repeating an encounter.

Proposed launch examples include a municipal authority seeking control, an underground network seeking profit and a church seeking influence over resurrection. A market, tavern, harbor, customs house, church and prison give six possible locations. These names are replaceable.

If the population falls below demand, tie arrivals to trade, inheritance or vacancies. If one faction dominates, offer internal disputes, appeals or resistance with different objectives. Preserve past outcomes. Never undo a death to repair the roster.

[Data responsibilities](architecture.md) · [Content rules](content.md) · [Long-run tests](verification.md)
