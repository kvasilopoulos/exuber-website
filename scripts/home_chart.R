# Writes src/data/home-chart.json: the series, BSADF sequence, 95% critical
# value and datestamp() episode shown on the home page. The page draws the
# chart from this file at build time, so the numbers it quotes are real
# exuber output. The Detect guide runs the same example and prints `printed`,
# the console output of summary() and datestamp(). Re-run after a change to radf(), radf_mc_cv() or sim_psy1():
#
#   Rscript scripts/home_chart.R
suppressMessages(library(exuber))

n <- 120
y <- sim_psy1(n = n, seed = 7)
rsim <- radf(y)
cv <- radf_mc_cv(n = n, seed = 1)
ds <- datestamp(rsim, cv, min_duration = 5)[[1]]
s <- summary(rsim, cv)[[1]]

options(width = 72, cli.width = 72, cli.unicode = TRUE)
printed <- list(
  summary = capture.output(print(summary(rsim, cv))),
  datestamp = capture.output(print(datestamp(rsim, cv, min_duration = 5)))
)

out <- list(
  call = list(sim = "sim_psy1(n = 120, seed = 7)", cv = "radf_mc_cv(n = 120, seed = 1)", min_duration = 5),
  exuber = as.character(packageVersion("exuber")),
  y = round(as.numeric(y), 3),
  bsadf = round(as.numeric(rsim$bsadf[, 1]), 3),
  cv95 = round(as.numeric(cv$bsadf_cv[, 2]), 3),
  summary = lapply(split(s, seq_len(nrow(s))), function(r) list(
    stat = as.character(r$stat), tstat = round(r$tstat, 2),
    cv90 = round(r$`90`, 2), cv95 = round(r$`95`, 2), cv99 = round(r$`99`, 2)
  )),
  episodes = lapply(split(as.data.frame(ds), seq_len(nrow(ds))), function(r) list(
    start = r$Start, peak = r$Peak, end = r$End, duration = r$Duration
  )),
  printed = lapply(printed, function(l) paste(l, collapse = "
"))
)
names(out$summary) <- NULL
names(out$episodes) <- NULL
jsonlite::write_json(out, "src/data/home-chart.json", auto_unbox = TRUE, digits = NA, pretty = TRUE)
