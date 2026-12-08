export type StackCategory = 'all' | 'vision' | 'framework' | 'deployment';

export interface StackAuditItem {
  id: string;
  category: Exclude<StackCategory, 'all'>;
  jobRequirement: string;
  verdict: 'Aligned' | 'Needs Refinement' | 'Over-Scoped';
  objectiveAssessment: string;
  peerReviewedEvidence: string;
  toddlerCanadian: string;
}

export interface CodeModule {
  id: 'pytorch' | 'opencv' | 'tensorflow';
  name: string;
  officialDocBasis: string;
  leakPrevention: string;
  code: string;
  functions: Array<{
    signature: string;
    timeComplexity: string;
    spaceComplexity: string;
    explanation: string;
    toddlerCanadian: string;
  }>;
}

export interface RootCauseAndFix {
  id: string;
  defectTitle: string;
  biasMechanism: string;
  primaryEvidence: string;
  solutionTitle: string;
  theoreticalBasis: string;
  implementationRule: string;
  toddlerCanadian: string;
}

export type NistFunctionCode = 'GV' | 'ID' | 'PR' | 'DE' | 'RS' | 'RC';

export interface NistControlItem {
  id: string;
  fn: NistFunctionCode;
  fnName: string;
  title: string;
  aiVisionControl: string;
  toddlerCanadian: string;
  defaultImplemented: boolean;
}

export interface VerifiedSource {
  id: string;
  kind: 'Peer-Reviewed Paper' | 'Official Repo & Issue' | 'NIST Standard';
  title: string;
  venueOrOrg: string;
  yearOrMetric: string;
  keyFinding: string;
}

export const JOB_SPEC_SUMMARY = {
  company: '以西結自動化股份有限公司 (Ezekiel Automation Co., Ltd.)',
  role: 'AI 軟體工程師 (AI Software Engineer — Industrial Visual Inspection)',
  location: 'Taipei, Datong District (No. 7, Ln. 83, Sec. 1, Chongqing N. Rd.)',
  compensation: 'NT$50,000+ / month (Full-time, 3+ years experience requested)',
  schedule: '08:30–17:30 · Business travel & overtime required · Class B driver licence',
  coreSkills: [
    'Python (TensorFlow, PyTorch)',
    'C++ & C# & JavaScript',
    'CNN, RNN, Transformer, Generative Models',
    'OpenCV & YOLO (Visual Inspection Software)',
  ],
};

export const STACK_AUDIT_ITEMS: StackAuditItem[] = [
  {
    id: 'stack-tf-pytorch',
    category: 'framework',
    jobRequirement: 'Simultaneous mastery of both PyTorch and TensorFlow plus C++, C#, and JavaScript',
    verdict: 'Over-Scoped',
    objectiveAssessment:
      'Requiring production fluency across five languages/frameworks at NT$50k+ fragments engineering focus. Official visual-inspection ecosystems standardize on PyTorch for model training and ONNX Runtime / TensorRT in C++ or C# for deterministic factory-floor inference.',
    peerReviewedEvidence:
      'Top-starred repositories confirm ecosystem consolidation: pytorch/pytorch (~106k+ stars) dominates CVPR/NeurIPS research reproducibility, while tensorflow/tensorflow (~201k+ stars) serves legacy TFLite/TFX pipelines.',
    toddlerCanadian:
      'Asking one person to carry five giant toy boxes at once makes them drop blocks, eh! It is way better to pick one favourite toy box for building and one sturdy wagon for moving toys.',
  },
  {
    id: 'stack-yolo-nms',
    category: 'vision',
    jobRequirement: 'OpenCV and YOLO for industrial visual defect inspection',
    verdict: 'Needs Refinement',
    objectiveAssessment:
      'Traditional anchor-based YOLO pipelines rely on Non-Maximum Suppression (NMS), whose O(N^2) candidate sorting adds tail latency and threshold sensitivity on dense tiny defects. Furthermore, supervised YOLO collapses when rare defects have few labels.',
    peerReviewedEvidence:
      'RT-DETR (CVPR 2024) and YOLOv10 (NeurIPS 2024) eliminate NMS via end-to-end bipartite or consistent dual assignments. For rare industrial defects, Dinomaly (CVPR 2025) shows unsupervised multi-class anomaly detection outperforms supervised detectors when defect examples are scarce.',
    toddlerCanadian:
      'Old block-spotters count the same Lego piece twice and have to clean up the mess slowly. Newer smart eyes like YOLOv10 and Dinomaly spot the weird crooked Lego right away without counting twice!',
  },
  {
    id: 'stack-rnn-cnn-transformer',
    category: 'vision',
    jobRequirement: 'CNN, RNN, Transformer, and Generative Models',
    verdict: 'Needs Refinement',
    objectiveAssessment:
      'RNNs are largely obsolete for static factory optical inspection and add sequential bottlenecks. Modern vision inspection combines hybrid CNN-Transformer encoders (for global context + local texture) and diffusion inpainting exclusively for minority defect synthesis.',
    peerReviewedEvidence:
      'DefectFill (CVPR 2025) uses inpainting diffusion models specifically to synthesize realistic rare defects onto clean surfaces to fix class imbalance, whereas Dinomaly (CVPR 2025) leverages Vision Transformer features without heavy recurrent layers.',
    toddlerCanadian:
      'You do not need a slow train (RNN) to look at a single picture of a cookie, eh! You just need good eyes and a helper that paints pretend cracks so you learn what broken cookies look like.',
  },
  {
    id: 'stack-opencv-cpp-interop',
    category: 'deployment',
    jobRequirement: 'OpenCV preprocessing paired with C++/C# factory deployment & web APIs',
    verdict: 'Aligned',
    objectiveAssessment:
      'Using OpenCV (opencv/opencv ~91k+ stars) for deterministic ROI cropping, colour-space normalization, and hardware camera capture in C++/Python, while decoupling frontend UI from inference via typed REST/gRPC APIs, matches industrial best practice—provided C++ native buffers are explicitly released.',
    peerReviewedEvidence:
      'PyTorch Issue #13246 documents that passing Python lists into forked DataLoader workers triggers Copy-on-Write RAM bloat, and OpenCV VideoCapture C++ heap allocations leak if not closed inside worker scope or spawned processes.',
    toddlerCanadian:
      'Using OpenCV is like wiping the camera lens with a soft cloth before taking a photo. Just remember to put the cap back on the marker when you are done, or the ink dries up and wastes all your paper!',
  },
];

export const CODE_MODULES: CodeModule[] = [
  {
    id: 'pytorch',
    name: 'PyTorch Official Safe DataLoader & NMS-Free Inference',
    officialDocBasis:
      'PyTorch Multiprocessing & DataLoader Docs + Resolved GitHub Issue #13246 (np.array avoids CoW refcount page duplication; spawn prevents fork deadlock).',
    leakPrevention:
      'Stores paths in a contiguous NumPy unicode array instead of a Python list; sets torch.multiprocessing start method to "spawn"; uses torch.inference_mode() and .detach().item() to prevent autograd graph retention.',
    code: `import numpy as np
import torch
from torch.utils.data import Dataset, DataLoader
from torchvision.io import decode_image, ImageReadMode

class IndustrialDefectDataset(Dataset):
    """Stores metadata in contiguous NumPy arrays (PyTorch Issue #13246 fix)."""
    def __init__(self, image_paths: list[str], labels: list[int]) -> None:
        # Avoid Python list ob_refcnt Copy-on-Write bloat across forked workers
        self.paths = np.asarray(image_paths, dtype=np.str_)
        self.labels = torch.tensor(labels, dtype=torch.int64)

    def __len__(self) -> int:
        return int(self.paths.shape[0])

    def __getitem__(self, idx: int) -> tuple[torch.Tensor, torch.Tensor]:
        # Official torchvision.io C++ decoder; avoids PIL/OpenCV handle retention
        img = decode_image(str(self.paths[idx]), mode=ImageReadMode.RGB)
        img_norm = img.to(dtype=torch.float32) / 255.0
        return img_norm, self.labels[idx]

@torch.inference_mode()
def evaluate_batch(
    model: torch.nn.Module,
    batch_imgs: torch.Tensor,
    device: torch.device,
) -> tuple[torch.Tensor, float]:
    """Zero-autograd inference with scalar metric extraction (no graph leak)."""
    inputs = batch_imgs.to(device, non_blocking=True)
    logits = model(inputs)
    probs = torch.softmax(logits, dim=-1)
    # Extract Python float via .item() so GPU tensor memory can be freed immediately
    mean_defect_prob = float(probs[:, 1].mean().detach().cpu().item())
    return probs.cpu(), mean_defect_prob

def create_safe_loader(dataset: Dataset, batch_size: int, num_workers: int) -> DataLoader:
    ctx = torch.multiprocessing.get_context("spawn")
    return DataLoader(
        dataset,
        batch_size=batch_size,
        shuffle=False,
        num_workers=num_workers,
        multiprocessing_context=ctx if num_workers > 0 else None,
        pin_memory=torch.cuda.is_available(),
        persistent_workers=num_workers > 0,
    )`,
    functions: [
      {
        signature: 'IndustrialDefectDataset.__init__(image_paths, labels)',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N * L_max)',
        explanation:
          'Packs N file paths of max length L_max into one contiguous NumPy buffer once, preventing O(N * W) page-fault duplication across W workers during epochs.',
        toddlerCanadian:
          'Lines up all the photo cards neatly in one flat tray so W helpers do not accidentally copy the whole toy box!',
      },
      {
        signature: 'IndustrialDefectDataset.__getitem__(idx)',
        timeComplexity: 'O(H * W * C)',
        spaceComplexity: 'O(H * W * C)',
        explanation:
          'Decodes one RGB image of height H, width W, and C=3 channels directly into a float32 tensor with constant O(1) index lookup.',
        toddlerCanadian:
          'Picks up just one picture card, washes off the dust, and passes it along right away.',
      },
      {
        signature: 'evaluate_batch(model, batch_imgs, device)',
        timeComplexity: 'O(B * M_ops)',
        spaceComplexity: 'O(B * (C*H*W + F))',
        explanation:
          'Runs forward pass for batch size B with torch.inference_mode() disabling autograd tape storage (F = intermediate activation footprint), and detaches scalar float.',
        toddlerCanadian:
          'Checks a small basket of cookies without writing down giant scratch-paper notes that fill up the table.',
      },
    ],
  },
  {
    id: 'opencv',
    name: 'OpenCV Official Context-Managed Frame Reader',
    officialDocBasis:
      'OpenCV C++/Python VideoCapture & Mat Memory Management Reference.',
    leakPrevention:
      'Never caches cv2.VideoCapture inside Dataset.__init__; opens and deterministically calls cap.release() in a finally block inside worker scope so native C++ FFMPEG buffers never leak.',
    code: `from contextlib import contextmanager
from typing import Iterator
import cv2
import numpy as np

@contextmanager
def open_video_stream(source: str) -> Iterator[cv2.VideoCapture]:
    """Deterministic RAII-style wrapper for OpenCV native C++ VideoCapture."""
    cap = cv2.VideoCapture(source)
    if not cap.isOpened():
        cap.release()
        raise RuntimeError(f"Unable to open optical inspection source: {source}")
    try:
        yield cap
    finally:
        cap.release()

def preprocess_inspection_frame(
    frame_bgr: np.ndarray,
    target_size: tuple[int, int] = (640, 640),
) -> np.ndarray:
    """Letterbox-free deterministic resize + BGR->RGB conversion."""
    # Single contiguous allocation for resized RGB float32 tensor (CHW)
    resized = cv2.resize(frame_bgr, target_size, interpolation=cv2.INTER_AREA)
    rgb = cv2.cvtColor(resized, cv2.COLOR_BGR2RGB)
    chw = np.transpose(rgb, (2, 0, 1)).astype(np.float32) * (1.0 / 255.0)
    return np.ascontiguousarray(chw)

def read_single_frame(source: str, frame_index: int) -> np.ndarray:
    with open_video_stream(source) as cap:
        cap.set(cv2.CAP_PROP_POS_FRAMES, frame_index)
        ok, frame = cap.read()
        if not ok or frame is None:
            raise ValueError(f"Frame {frame_index} unreadable from stream")
        return preprocess_inspection_frame(frame)`,
    functions: [
      {
        signature: 'open_video_stream(source)',
        timeComplexity: 'O(1) handle init',
        spaceComplexity: 'O(B_codec)',
        explanation:
          'Guarantees native C++ heap codec buffers (B_codec) are freed deterministically via cap.release() even on frame-read exceptions.',
        toddlerCanadian:
          'Opens the camera door, peeks inside, and always clicks the latch shut after—never leaves the fridge door open!',
      },
      {
        signature: 'preprocess_inspection_frame(frame_bgr, target_size)',
        timeComplexity: 'O(H_in * W_in + H_out * W_out)',
        spaceComplexity: 'O(C * H_out * W_out)',
        explanation:
          'Area interpolation downsamples pixels linearly in one pass, converts BGR to RGB, and transposes to contiguous CHW layout for C++/ONNX kernels.',
        toddlerCanadian:
          'Shrinks a giant poster down to postcard size and puts the red, green, and blue crayons in the right order.',
      },
    ],
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow Official tf.data Prefetch & Autotune Pipeline',
    officialDocBasis:
      'TensorFlow Official tf.data Performance Guide (Better performance with the tf.data API).',
    leakPrevention:
      'Avoids Python generator closure leaks and eager tensor accumulation inside loops by using vectorized tf.io.decode_image, deterministic caching only for small splits, and AUTOTUNE prefetching.',
    code: `import tensorflow as tf

def decode_and_resize(
    path: tf.Tensor,
    label: tf.Tensor,
    img_size: tuple[int, int] = (640, 640),
) -> tuple[tf.Tensor, tf.Tensor]:
    """Graph-compiled C++ file read + resize without Python GIL contention."""
    raw_bytes = tf.io.read_file(path)
    image = tf.io.decode_image(raw_bytes, channels=3, expand_animations=False)
    image.set_shape([None, None, 3])
    image = tf.image.resize(image, img_size, method=tf.image.ResizeMethod.AREA)
    image = tf.cast(image, tf.float32) / 255.0
    return image, label

def build_tf_inspection_pipeline(
    file_paths: list[str],
    labels: list[int],
    batch_size: int = 16,
    is_training: bool = False,
) -> tf.data.Dataset:
    """Official tf.data pipeline: map -> batch -> prefetch(AUTOTUNE)."""
    ds = tf.data.Dataset.from_tensor_slices((file_paths, labels))
    if is_training:
        ds = ds.shuffle(buffer_size=min(len(file_paths), 2048), reshuffle_each_iteration=True)
    ds = ds.map(
        lambda p, y: decode_and_resize(p, y),
        num_parallel_calls=tf.data.AUTOTUNE,
        deterministic=not is_training,
    )
    ds = ds.batch(batch_size, drop_remainder=is_training)
    return ds.prefetch(buffer_size=tf.data.AUTOTUNE)`,
    functions: [
      {
        signature: 'decode_and_resize(path, label, img_size)',
        timeComplexity: 'O(H_in * W_in + H_out * W_out)',
        spaceComplexity: 'O(H_out * W_out * C)',
        explanation:
          'Executes inside TensorFlow C++ graph runtime with zero Python object retention per sample.',
        toddlerCanadian:
          'Reads the photo inside a super-fast machine tunnel so Python does not have to hold every single picture.',
      },
      {
        signature: 'build_tf_inspection_pipeline(file_paths, labels, batch_size)',
        timeComplexity: 'O(N / P + B * H * W) per batch',
        spaceComplexity: 'O(B_shuffle + B_prefetch * B * H * W)',
        explanation:
          'Caps shuffle buffer to min(N, 2048) to prevent O(N) RAM spikes and overlaps CPU decoding (P parallel calls) with GPU compute via AUTOTUNE.',
        toddlerCanadian:
          'While one truck delivers a box of toys, the next truck is already packed and waiting—and the parking lot stays small!',
      },
    ],
  },
];

export const ROOT_CAUSES_AND_FIXES: RootCauseAndFix[] = [
  {
    id: 'fix-1-leakage',
    defectTitle: 'Root Cause 1: Production-Batch & Camera-Frame Data Leakage',
    biasMechanism:
      'Randomly splitting factory conveyor images scatters consecutive frames of the exact same physical part or lighting batch across train and test sets. Models memorize background scratches or sensor noise rather than defect geometry, inflating mAP and AUROC artificially.',
    primaryEvidence:
      'CVPR/NeurIPS 2024–2025 leakage audits (feature-space overlap filtering via DINOv2 embeddings & group-wise evaluation splits); InfoScissors (NeurIPS 2024) on mutual-information leakage bounds.',
    solutionTitle: 'Solution 1: Group-Wise Production-Lot Splits + Embedding Near-Duplicate Deduplication',
    theoreticalBasis:
      'Enforcing group-wise isolation (grouping by wafer/part ID, production lot, and shift) plus cosine-similarity thresholding in pretrained vision embedding space guarantees zero mutual information overlap between train and test partitions.',
    implementationRule:
      'Partition strictly by production_lot_id / part_serial before augmentation; reject any test sample with DINOv2 embedding cosine similarity > 0.96 to training.',
    toddlerCanadian:
      'If you peek at the exact same broken cup before the quiz, getting 100% does not mean you know all cups! Put Monday’s cups in the study pile and Tuesday’s cups in the quiz pile, eh.',
  },
  {
    id: 'fix-2-imbalance',
    defectTitle: 'Root Cause 2: Severe Class Imbalance & Misleading Accuracy / AUROC',
    biasMechanism:
      'Factory lines yield 99%+ normal items and <1% critical defects. Standard cross-entropy and overall Accuracy reward trivial majority-class collapse (99.5% accuracy while missing 100% of defects), and unbalanced sampling causes gradient starvation on rare defect morphologies.',
    primaryEvidence:
      'Cortes, Mohri & Zhong (NeurIPS 2025): "Improved Balanced Classification with Theoretically Grounded Loss Functions"; Shwartz-Ziv et al. (NeurIPS 2023): "Simplifying Neural Network Training Under Class Imbalance"; DefectFill (CVPR 2025).',
    solutionTitle: 'Solution 2: Theoretically Grounded Balanced Loss + Inpainting Defect Synthesis + PR-AUC / Worst-Subgroup Metrics',
    theoreticalBasis:
      'Replace unweighted cross-entropy with logit-adjusted / balanced loss functions proven to optimize balanced risk (NeurIPS 2025), supplement scarce classes with localized inpainting diffusion (DefectFill, CVPR 2025), and gate releases on Macro-Recall, PR-AUC, and worst-case defect-type recall.',
    implementationRule:
      'Never report top-line Accuracy alone; enforce per-defect-class Recall >= target threshold and track calibration error (ECE) on out-of-distribution lighting shifts.',
    toddlerCanadian:
      'If there are 99 good apples and 1 bruised apple, saying "every apple is good!" gets you 99 out of 100—but someone still eats a yucky bruised apple! Grade yourself on how well you catch the bruised ones.',
  },
  {
    id: 'fix-3-shortcuts',
    defectTitle: 'Root Cause 3: Structural NMS Latency & Shortcut Feature Learning (Selection Bias)',
    biasMechanism:
      'Training data collected on a single clean camera rig under fixed factory lighting creates selection bias. As shown by Neural Tangent Kernel (NTK) shortcut analysis, networks latch onto dominant low-frequency illumination or fixture artifacts instead of causal defect edges; meanwhile anchor-based YOLO NMS introduces O(N^2) latency spikes.',
    primaryEvidence:
      'Lim et al. (NeurIPS 2025): "Shortcut Features as Top Eigenfunctions of NTK"; RT-DETR (CVPR 2024) & YOLOv10 (NeurIPS 2024) NMS-free architectures; Dinomaly (CVPR 2025).',
    solutionTitle: 'Solution 3: NMS-Free End-to-End Architecture + Counterfactual Illumination Audits',
    theoreticalBasis:
      'Adopting NMS-free bipartite matching (RT-DETR / YOLOv10) or unsupervised multi-class anomaly reconstruction (Dinomaly) removes O(N^2) post-processing jitter and rare-label overfitting, while counterfactual foreground-background stress tests break NTK shortcut eigenfunctions.',
    implementationRule:
      'Benchmark on shifted-lighting / unseen-camera-station splits; verify predictions remain invariant when fixture background crops are swapped.',
    toddlerCanadian:
      'Do not guess a cookie is broken just because the kitchen lamp flickered! Test your eyes under sunny windows and dim lamps so you only look at the cookie itself.',
  },
];

export const NIST_CSF_CONTROLS: NistControlItem[] = [
  {
    id: 'GV.OC-01',
    fn: 'GV',
    fnName: 'Govern',
    title: 'AI Inspection Risk & Supply Chain Policy',
    aiVisionControl:
      'Establish formal risk thresholds for false-negative defect escapes, pin dependencies via SBOM/hashes (PyTorch, OpenCV, ONNX Runtime), and prohibit unverified third-party model weights.',
    toddlerCanadian:
      'Write down the house rules first: only use clean, trusted toy blocks from safe boxes, eh!',
    defaultImplemented: true,
  },
  {
    id: 'ID.AM-01',
    fn: 'ID',
    fnName: 'Identify',
    title: 'Model, Dataset & Edge Camera Asset Inventory',
    aiVisionControl:
      'Catalogue all industrial cameras, inference nodes, training dataset versions, lot-split manifests, and SHA-256 checksums of deployed model weights.',
    toddlerCanadian:
      'Count every camera, picture folder, and robot helper so nothing goes missing in the toy room.',
    defaultImplemented: true,
  },
  {
    id: 'PR.DS-01',
    fn: 'PR',
    fnName: 'Protect',
    title: 'Input Sanitization, TLS & Least-Privilege Inference',
    aiVisionControl:
      'Validate uploaded image magic bytes/dimensions before OpenCV decoding (preventing malformed codec exploits), sign model artifacts, and run inference containers as non-root with read-only filesystems.',
    toddlerCanadian:
      'Put a sturdy safety helmet and lock on the camera box so strangers cannot slip sneaky fake pictures inside.',
    defaultImplemented: true,
  },
  {
    id: 'DE.CM-01',
    fn: 'DE',
    fnName: 'Detect',
    title: 'Data Drift, Leakage & Memory Anomaly Monitoring',
    aiVisionControl:
      'Monitor continuous OOD embedding distance, worker RSS memory growth (catching native C++ OpenCV or CoW leaks early), and sudden calibration drift in defect predictions.',
    toddlerCanadian:
      'Watch the gauge like a hawk—if the bucket starts overflowing or the apples look weird, ring the bell right away!',
    defaultImplemented: false,
  },
  {
    id: 'RS.MI-01',
    fn: 'RS',
    fnName: 'Respond',
    title: 'Automated Fail-Safe & Quarantine Routing',
    aiVisionControl:
      'When confidence drops below calibrated threshold or an adversarial/corrupt frame triggers parser errors, route the factory part to manual human QA and quarantine the suspicious payload.',
    toddlerCanadian:
      'If a picture looks fuzzy or broken, stop the conveyor belt gently and ask a grown-up to take a look!',
    defaultImplemented: false,
  },
  {
    id: 'RC.RP-01',
    fn: 'RC',
    fnName: 'Recover',
    title: 'Signed Golden-Model Rollback & Post-Incident Retraining',
    aiVisionControl:
      'Maintain immutable golden model checkpoints for one-command rollback, audit root causes with group-wise split verification, and re-validate PR-AUC before restoring automated pass/fail.',
    toddlerCanadian:
      'Keep your best backup block tower safe in a closet so if anything tips over, you can put the good one back fast!',
    defaultImplemented: false,
  },
];

export const VERIFIED_SOURCES: VerifiedSource[] = [
  {
    id: 'src-rtdetr',
    kind: 'Peer-Reviewed Paper',
    title: 'DETRs Beat YOLOs on Real-time Object Detection (RT-DETR)',
    venueOrOrg: 'CVPR',
    yearOrMetric: '2024',
    keyFinding: 'Eliminates NMS post-processing latency bottleneck in real-time object detection.',
  },
  {
    id: 'src-yolov10',
    kind: 'Peer-Reviewed Paper',
    title: 'YOLOv10: Real-Time End-to-End Object Detection',
    venueOrOrg: 'NeurIPS',
    yearOrMetric: '2024',
    keyFinding: 'Consistent dual assignments enable end-to-end NMS-free YOLO training and inference.',
  },
  {
    id: 'src-defectfill',
    kind: 'Peer-Reviewed Paper',
    title: 'DefectFill: Realistic Defect Generation with Inpainting Diffusion Model for Visual Inspection',
    venueOrOrg: 'CVPR (Song et al.)',
    yearOrMetric: '2025',
    keyFinding: 'Synthesizes realistic minority industrial defects to resolve severe class scarcity.',
  },
  {
    id: 'src-dinomaly',
    kind: 'Peer-Reviewed Paper',
    title: 'Dinomaly: The Less Is More Philosophy in Multi-Class Unsupervised Anomaly Detection',
    venueOrOrg: 'CVPR (Guo et al.)',
    yearOrMetric: '2025',
    keyFinding: 'Multi-class unsupervised anomaly detection using ViT features without per-defect labels.',
  },
  {
    id: 'src-cortes',
    kind: 'Peer-Reviewed Paper',
    title: 'Improved Balanced Classification with Theoretically Grounded Loss Functions',
    venueOrOrg: 'NeurIPS (Cortes, Mohri & Zhong)',
    yearOrMetric: '2025',
    keyFinding: 'Theoretically grounded loss formulations for balanced multi-class risk under skew.',
  },
  {
    id: 'src-shwartzziv',
    kind: 'Peer-Reviewed Paper',
    title: 'Simplifying Neural Network Training Under Class Imbalance',
    venueOrOrg: 'NeurIPS (Shwartz-Ziv et al.)',
    yearOrMetric: '2023',
    keyFinding: 'Disentangles representation and classifier adjustments under severe class skew.',
  },
  {
    id: 'src-infoscissors',
    kind: 'Peer-Reviewed Paper',
    title: 'Reimagining Mutual Information for Enhanced Defense against Data Leakage in Collaborative Inference',
    venueOrOrg: 'NeurIPS (Duan et al.)',
    yearOrMetric: '2024',
    keyFinding: 'Bounds mutual-information leakage across edge-cloud vision pipelines.',
  },
  {
    id: 'src-ntk',
    kind: 'Peer-Reviewed Paper',
    title: 'Shortcut Features as Top Eigenfunctions of NTK: A Linear Neural Network Case and More',
    venueOrOrg: 'NeurIPS (Lim et al.)',
    yearOrMetric: '2025',
    keyFinding: 'Explains mathematically why models latch onto spurious selection-bias shortcuts.',
  },
  {
    id: 'src-pytorch',
    kind: 'Official Repo & Issue',
    title: 'pytorch/pytorch — Issue #13246 (DataLoader CoW Memory Bloat) & Official Multiprocessing Docs',
    venueOrOrg: 'GitHub / PyTorch Docs',
    yearOrMetric: '~106k+ Stars',
    keyFinding: 'Use contiguous NumPy arrays/tensors and spawn context to eliminate worker RAM growth.',
  },
  {
    id: 'src-tf',
    kind: 'Official Repo & Issue',
    title: 'tensorflow/tensorflow — Official tf.data Performance & Prefetch Reference',
    venueOrOrg: 'GitHub / TensorFlow Docs',
    yearOrMetric: '~201k+ Stars',
    keyFinding: 'AUTOTUNE parallel map + bounded shuffle + prefetch overlaps I/O with accelerator compute.',
  },
  {
    id: 'src-opencv',
    kind: 'Official Repo & Issue',
    title: 'opencv/opencv — Official C++/Python VideoCapture & Mat Resource Lifecycle',
    venueOrOrg: 'GitHub / OpenCV Docs',
    yearOrMetric: '~91k+ Stars',
    keyFinding: 'Explicit cap.release() inside worker scope prevents native C++ FFMPEG heap leaks.',
  },
  {
    id: 'src-ultralytics',
    kind: 'Official Repo & Issue',
    title: 'ultralytics/ultralytics — Industrial YOLO Detection Reference Repository',
    venueOrOrg: 'GitHub',
    yearOrMetric: '~62k+ Stars',
    keyFinding: 'Widely reproduced YOLO training/export baseline; pairs with ONNX/TensorRT deployment.',
  },
  {
    id: 'src-nist',
    kind: 'NIST Standard',
    title: 'NIST Cybersecurity Framework (CSF) 2.0',
    venueOrOrg: 'National Institute of Standards and Technology',
    yearOrMetric: '2024 Standard',
    keyFinding: 'Six core functions: Govern (GV), Identify (ID), Protect (PR), Detect (DE), Respond (RS), Recover (RC).',
  },
];
