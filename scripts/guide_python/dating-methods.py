# %% load
import exuber
from exuber.sim import sim_ps1

# %% dgp
y = sim_ps1(n=100, seed=1)

# %% hls
exuber.dating_hls(y, trim=0.05)

# %% knp
exuber.dating_knp(y, trim=0.05)

# %% pdc
exuber.dating_pdc(y, regimes=3, trim=0.05)

# %% hlw
exuber.dating_hlw(y, trim=0.1, nboot=199, seed=1)
