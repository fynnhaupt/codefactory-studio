# Localize with next-intl from the start

The dashboard uses `next-intl` with locale-prefixed routes (`app/[locale]/`) even though English is the only locale, because more languages are planned and adding the `[locale]` segment and extracting strings later would mean moving every route and rewriting every page.
