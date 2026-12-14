# A quote for a job

A quote for a job holds lines of every kind: windows, awnings and cut glass. Its page is
`/glass/quotes/<id>`. "New Quote" in the toolbar of the Dashboard and of Orders opens `/glass/quotes/new`.

| Part | Location |
| --- | --- |
| Quote page | `app/glass/quotes/[id]/page.tsx` |
| Row shape, margin and totals | `utils/quote-store.ts` |
| The draft during a trip to a calculator, lines from a customer's order, and the copy of a reissued quote | `utils/quote-draft.ts` |
| Handover between the quote and a calculator | `utils/line-editing.ts` |
| A calculator with no line to price | `components/page/NoLineToPrice.tsx` |
| The customer's copy | `components/PrintedQuote.tsx` |
| Checks | `utils/quote-store.test.ts`, `utils/quote-draft.test.ts` |

## Lines

The operator adds a line and picks its kind. The calculator for that kind prices the line, and the
line comes back to the quote. Edit sends a line to its calculator again. The quote waits in session
storage during the trip.

A calculator prices only a line that a quote or an order sends. The calculator keeps no quote of its
own, so it does not name, save, print or convert a quote. A calculator that opens with no line prices
nothing and shows the way to a new quote. The navigation therefore has no calculator item. A calculator shows Orders selected.

While a calculator prices a line, its toolbar offers only Save To Quote and Back To Quote. For a line
of an order, Save To Order and Back To Order replace them. The toolbar is the only way out. Save To
Order saves an order that has been saved before. A new order is saved by Save Order, the one save
action on the order page.

A new quote line offers Add To Quote and Back To Quote. Add To Quote puts the line on the
quote and keeps the calculator open with the same settings, so the operator changes what differs and
adds the next line. A LAST ADDED card names the line number and the height and width (length for a
window) of the line added last. Back To Quote returns without the line on screen, and the lines
already added stay.

A quote saves itself. A line that comes back from its calculator saves the quote, and a new quote
gets its number then. On a quote with a number, leaving a field, Remove and lines read from an order
also save it. Remove asks first, and refuses the last line of a saved quote. The badge shows SAVING,
then SAVED. Save Quote shows only on a new quote whose lines did not come from a calculator, such as
a copy.

"Read a customer's order" on the quote page reads an order from a PDF or a Word document. Each ticked
piece becomes a cut-glass line at cost. See [order-import.md](order-import.md).

The page lists the first 10 lines, and a button shows the rest. A line after the first 10 that comes
back from its calculator opens the full list, so the operator sees its price. Lines from a customer's
order open the full list in the same way.

An edited line is priced from the rates again, so a change to the piece changes its cost. The glass
calculator keeps the previous cost as the manual cost. To keep that cost, clear the rates box.

## Margin

Each line has its own margin, in percent on cost. The margin is a markup: 20 percent prices a $100
cost at $120. The page shows the margin of each line that has a cost, and a change to it prices that
line and its extras again. The other lines keep their prices. The line stores its margin as the
markup of its draft, so a line edited in its calculator comes back at the same margin.

A new line starts at 20 percent, the markup that the glass calculator starts at. This includes a
piece read off a customer's order. The awning rates
carry a 40 percent margin, and the window rates carry 35 or 40 percent by type. A window or awning
line at 20 percent is therefore cheaper than the rates alone make it.

A calculator prices a quote line at cost:

- The glass calculator applies no markup and hides its markup field. A manual price is a manual
  cost.
- The window and awning calculators set every margin rate to zero, the Marine Window Service
  margin included. The window calculator also sets the uplift to zero. Packing stays in the window
  cost, so the margin applies to packing.

The quote stores the cost of each line and each extra, and the price at the margin of the line. The page
rounds a price to the cent, so the unit price times the quantity is the printed amount.

## The customer's copy

The paper shows prices only. It shows no cost and no margin. An order made from the quote gets the
prices. A glass line on the order carries the margin of its quote line as its markup.

The layout of the paper follows an invoice: the issuer, the customer, one row for each line, and a
totals block with GST. The type is Berkeley Mono, served from `public/fonts`.

The reference is `Q-` and the first eight hex digits of the row id, such as `Q-3F2A9C1E`. The quote
list and the quote page show the same reference, so a customer can quote it back. Two quotes can
share a reference, but the chance stays under 1% until about 9,000 quotes. A quote with no save
prints "Draft, not issued" in place of the reference.

The footer promises a 30-day price hold from the quote date. After the hold, an unanswered quote
reads as expired, as [feedback-loops.md](feedback-loops.md) describes.

## Lines at their own margin

A line with no cost keeps its price, which already holds the margin of its calculator. Two examples
are a line of a quote that a calculator wrote, and a line of a quote whose row stores no costs. The
line has no margin to change. The page shows no margin for the line, marks it, and totals it apart.
Edit the line to price it at cost. It then comes back at 20 percent, not at the markup of its
calculator.

## Customer

Pick the customer from the list. For a customer who is not on file, type the name. The name prints
on the quote. "Add To Customers" puts the typed name on the customer list and on the quote. If the
list has a customer with that name, the button picks that customer. Adding a customer needs the
`master_data:write` permission, which the standard role does not have. Contact details go on the
customers page at `/glass/clients`.

## Saved quotes

A quote that a customer orders again can be saved to that customer. Pick the customer from the list,
and tick "Save to <customer> to reissue later". The box shows only for a customer
on the list, because a walk-in has no saved quotes. The row keeps the flag in
`specification.savedToCustomer`. The quote page saves a quote from a calculator as a quote for a job,
so every saved quote is a quote for a job.

A new quote lists the saved quotes of its customer until the quote has a line. Reissue on that list
copies a saved quote into the new quote. Reissue in the toolbar of a quote opens a new quote that
copies it, saved or not.

The copy has the customer, notes and lines of the saved quote, each line at its margin, and the date of today. The
30-day price hold starts again on that date. Each line keeps its price, and a change to the rates
does not change it. Until it is saved, the page names the quote that the copy came from. Edit a line
to price it on today's rates. Save Quote, or a line back from its calculator, gives the copy its own
number. The saved quote does not
change, and the copy is not saved to the customer.

An unsaved copy stays in the browser tab, so New Quote opens it again. Discard Copy empties the new
quote and keeps the customer, so the saved quotes show again.
