# %% load
import exuber
import pandas as pd
from exuber.sim import sim_blan, sim_coexplosive, sim_common, sim_div, sim_evans, sim_psy1, sim_psy2

# %% psy-experiment
n = 200
pf = sim_div(n, seed=1)  # fundamental price
pb = sim_evans(n, seed=3)  # periodically collapsing bubble
p = pf + 20 * pb  # kappa = 20

# %% psy-radf
cv = exuber.radf_mc_cv(n, seed=1)
exuber.datestamp(exuber.radf(p), cv)

# %% sims
sims = pd.DataFrame({
    "psy1": sim_psy1(100, seed=1),
    "psy2": sim_psy2(100, seed=2),
    "evans": sim_evans(100, seed=3),
    "blan": sim_blan(100, seed=4),
})

# %% multi
print(sim_common(n_series=3, n=100, seed=1)[:6])
sim_coexplosive(n=100, lag=2, seed=1)[:6]  # columns [x, y]
