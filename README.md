# TwinWM: A Twin Knows What Pixels Don't

**Video Generators as Physically Grounded Robot World Models**

**Chen Chen**<sup>1,3,*</sup>, **Chaonan Ji**<sup>3,†</sup>, **Hanzhuo Huang**<sup>2,3,*</sup>, **Xiaoqiang Liu**<sup>3</sup>, **Guoxin Zhang**<sup>3</sup>, **Pengfei Wan**<sup>3,‡</sup>

<sup>1</sup>University of Chinese Academy of Sciences &emsp; <sup>2</sup>ShanghaiTech University &emsp; <sup>3</sup>KlingAI Research  
<sup>*</sup>This work was conducted during the authors' internships at KlingAI. &emsp; <sup>†</sup>Project Leader. &emsp; <sup>‡</sup>Corresponding Author.

- **arXiv:** https://arxiv.org/abs/2612.08422
- **Project Page:** https://chenchen235.github.io/TwinWM/
- **Paper PDF (with Appendix):** [`assets/TwinWM-arXiv.pdf`](assets/TwinWM-arXiv.pdf)

![TwinWM Overview](assets/fig2_method.png)

## Highlights
- **AgileX Piper Workcell:** Raises held-out placement recall from **48.1%** (`TwinWM (SFT)`) to **64.8%** (`TwinWM`), lifts real-image placement recall **5×** (**10.0% → 50.0%**), cuts grasp-offset lift-curve error by **73%** (**0.141 → 0.038**), halves closed-loop false placements, and raises five-policy ranking correlation from **ρ = 0.616** to **0.895**.
- **Interactive World Simulator (IWS):** Consistently improves counterfactual accuracy across rigid mug grasping, deformable rope routing, granular pile sweeping, and planar Push-T.
- **Dark Franka FR3 (33 real demos):** Two-stage twin grounding raises dark real-robot strict agreement from **55.0%** to **85.0%**, eliminates real-init closed-loop false placements (**56.5% → 0.0%**), triples realized twin policy success (**7.1% → 21.4%**), and unlocks statistically significant nine-policy ranking (**ρ = 0.77**).

## Citation
```bibtex
@article{chen2026twinwm,
  title={A Twin Knows What Pixels Don't: Video Generators as Physically Grounded Robot World Models},
  author={Chen, Chen and Ji, Chaonan and Huang, Hanzhuo and Liu, Xiaoqiang and Zhang, Guoxin and Wan, Pengfei},
  journal={arXiv preprint arXiv:2612.08422},
  year={2026},
  eprint={2612.08422},
  archivePrefix={arXiv},
  primaryClass={cs.RO},
  url={https://arxiv.org/abs/2612.08422}
}
```
