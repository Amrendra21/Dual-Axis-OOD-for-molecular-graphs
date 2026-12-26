import katex from "katex";

export interface EquationGroup {
  id: string;
  title: string;
  summary: string;
  formulas: { label: string; html: string }[];
}

const RAW_EQUATIONS = [
  {
    id: "eq1-3",
    title: "Eq. 1–3 · GINE layer update, mean+sum pooling & masked multitask loss",
    summary:
      "4-layer edge-aware message passing producing a 256-d graph embedding (val macro-AUROC 0.8291 at epoch 19).",
    formulas: [
      {
        label: "Eq. 1 · GINE Update",
        latex:
          "\\mathbf{h}_v^{(k)} = \\mathrm{MLP}^{(k)}\\!\\left((1 + \\epsilon^{(k)})\\mathbf{h}_v^{(k-1)} + \\sum_{u \\in \\mathcal{N}(v)} \\mathrm{ReLU}\\!\\left(\\mathbf{h}_u^{(k-1)} + \\mathbf{W}_{\\text{edge}}^{(k)} \\mathbf{e}_{uv}\\right)\\right)",
      },
      {
        label: "Eq. 2 · Pooling Readout",
        latex:
          "\\mathbf{z} = \\left[ \\frac{1}{|\\mathcal{V}|}\\sum_{v \\in \\mathcal{V}} \\mathbf{h}_v^{(4)} \\;\\Big\\|\\; \\sum_{v \\in \\mathcal{V}} \\mathbf{h}_v^{(4)} \\right] \\in \\mathbb{R}^{256}",
      },
      {
        label: "Eq. 3 · Masked BCE Loss",
        latex:
          "\\mathcal{L}_{\\text{tox}} = -\\frac{1}{\\sum_{t=1}^{12} m_t}\\sum_{t=1}^{12} m_t \\left[ y_t \\log \\hat{y}_t + (1 - y_t)\\log(1 - \\hat{y}_t) \\right]",
      },
    ],
  },
  {
    id: "eq4-6",
    title: "Eq. 4–5 · Fine-tuned GINE validity detector (V)",
    summary:
      "2-layer MLP head (256 → 64 → 1) fine-tuned end-to-end for 6 epochs with positive class weight 5.0.",
    formulas: [
      {
        label: "Eq. 4 · Validity Head",
        latex:
          "V(G) = \\sigma\\!\\left(\\mathbf{w}_{\\text{val}}^\\top \\mathrm{ReLU}(\\mathbf{W}_1 \\mathbf{z} + \\mathbf{b}_1) + b_2\\right) \\in [0, 1]",
      },
      {
        label: "Eq. 5 · Weighted BCE",
        latex:
          "\\mathcal{L}_{\\text{val}} = -\\left[ 5.0 \\cdot y \\log V(G) + (1 - y)\\log(1 - V(G)) \\right]",
      },
    ],
  },
  {
    id: "eq7-9",
    title: "Eq. 6–8 · Non-squared Ledoit–Wolf Mahalanobis novelty (N) & ECFP4",
    summary:
      "Square-root Mahalanobis distance on frozen 256-d embeddings with analytical shrinkage α = 0.003779.",
    formulas: [
      {
        label: "Eq. 7 · Mahalanobis Distance (non-squared)",
        latex:
          "N_{\\text{Mahal}}(G) = \\sqrt{(\\mathbf{z} - \\hat{\\boldsymbol{\\mu}})^\\top \\hat{\\boldsymbol{\\Sigma}}_{\\text{LW}}^{-1} (\\mathbf{z} - \\hat{\\boldsymbol{\\mu}})}",
      },
      {
        label: "Eq. 8 · Ledoit–Wolf Shrinkage",
        latex:
          "\\hat{\\boldsymbol{\\Sigma}}_{\\text{LW}} = (1 - \\alpha)\\mathbf{S} + \\alpha \\frac{\\mathrm{Tr}(\\mathbf{S})}{p}\\mathbf{I}, \\quad p = 256, \\; \\alpha = 0.003779",
      },
      {
        label: "Eq. 9 · ECFP4 Tanimoto Distance",
        latex:
          "N_{\\text{ECFP4}}(G) = 1 - \\max_{G' \\in \\mathcal{D}_{\\text{train}}} \\frac{|\\phi(G) \\cap \\phi(G')|}{|\\phi(G) \\cup \\phi(G')|}",
      },
    ],
  },
  {
    id: "eq10-12",
    title: "Eq. 10–12 · Post-hoc baselines & four-box decision router",
    summary:
      "MSP-like and energy-like scores from toxicity logits; dual-threshold routing calibrated on id_val.",
    formulas: [
      {
        label: "Eq. 10 · MSP-like",
        latex: "S_{\\text{MSP}}(G) = 1 - \\max_t \\max(\\hat{p}_t, 1 - \\hat{p}_t)",
      },
      {
        label: "Eq. 11 · Energy-like",
        latex:
          "S_{\\text{Energy}}(G) = -\\sum_{t=1}^{12} \\log\\!\\left(1 + \\exp(z_{t,1} - z_{t,0})\\right)",
      },
      {
        label: "Eq. 12 · Four-Box Router",
        latex:
          "\\mathrm{Regime}(G) = \\begin{cases} \\text{Normal}, & V \\le t_V \\land N \\le t_N \\\\ \\text{Corrupted}, & V > t_V \\land N \\le t_N \\\\ \\text{Novel}, & V \\le t_V \\land N > t_N \\\\ \\text{Both}, & V > t_V \\land N > t_N \\end{cases}",
      },
    ],
  },
];

export function renderEquations(): EquationGroup[] {
  return RAW_EQUATIONS.map((group) => ({
    id: group.id,
    title: group.title,
    summary: group.summary,
    formulas: group.formulas.map((f) => ({
      label: f.label,
      html: katex.renderToString(f.latex, {
        displayMode: true,
        throwOnError: false,
        strict: "ignore",
      }),
    })),
  }));
}
