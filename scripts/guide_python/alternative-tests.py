# %% load
import exuber
from exuber.sim import sim_innov, sim_psy1

# %% lbi
y = sim_psy1(n=60, te=1, tf=60, c=0.03, alpha=0, seed=1)  # fixed rho = 1.03 throughout
exuber.lbi_test(y)

# %% quantile-test
y_t3 = sim_psy1(n=100, seed=1, e=sim_innov(99, dist="t", df=3, seed=1))
exuber.quantile_test(y_t3, nrep=100, seed=1)
