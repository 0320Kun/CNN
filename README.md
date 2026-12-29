# AI Repair Technician — Inside a CNN

**English** · [繁體中文](README.zh-TW.md)

[Play all eight rooms](https://0320kun.github.io/CNN/games/CNN-FPS-V3.3.html) · [Download the standalone game](https://github.com/0320Kun/CNN/raw/refs/heads/main/games/CNN-FPS-V3.3.html) · [Browse screenshots](docs/screenshots/)

How do you build a bridge out of a line of pixels? In the second room, you arrange nine weights on a chip and scan a wall. The stronger the response, the higher a platform rises. If your filter also reacts to vertical lines, the wrong platforms light up.

That bridge is your first working convolution filter. Across eight first-person puzzles, you’ll repair a vision system and learn how a **convolutional neural network (CNN)** turns pixels into predictions. No programming experience is required.

> **Game language:** V3.3 is playable in Traditional Chinese. English gameplay is planned. This guide covers the controls and objectives in English.

![The model diagnostics room showing a misclassified image and a confusion matrix](docs/screenshots/CNN-FPS-V3.3-7.png)

## Start playing

Use a desktop browser with WebGL, a keyboard, and a mouse. For offline play, open the downloaded `CNN-FPS-V3.3.html` file in Chrome. The game runs locally without a server or package installation. **Reloading starts a new run.**

In the first room, press **F** to reveal pixel values. Match the heart on the left by editing the panel on the right. Press **1** for half brightness or **2** for full brightness, then left-click to paint or right-click to erase. Walk through **EXIT** when the door opens.

| Control | Action |
| --- | --- |
| WASD / Shift | Move / sprint |
| Drag the mouse or use the arrow keys | Look around |
| Left-click / right-click | Operate a device / reverse the action where supported |
| E / Q | Use the same actions with the center reticle |
| B | Open your robot guide’s lab notebook (小鈴的實驗筆記) and try an experiment without changing the puzzle |
| H | Ask for a hint (提示) |
| R | Return to the room entrance |
| Esc | Pause or restart the current room |

## Eight rooms, one vision system

| Room | Your task | What you learn |
| --- | --- | --- |
| 01 · Pixel Inspection | Restore a damaged heart using three brightness levels. | Pixels and matrices |
| 02 · Convolution Lab | Build a filter that raises the central bridge and ignores vertical lines. | Weights and feature maps |
| 03 · Signal Control | Turn one dial to satisfy two sets of power targets. | Bias and ReLU |
| 04 · Data Compression | Extract the strongest signal in each region, then calculate its average. | Max and average pooling |
| 05 · Feature Analysis | Compare the positions of horizontal, vertical, and diagonal responses to identify cargo markings. | Channels and spatial patterns |
| 06 · Training Reactor | Train a classifier before you spend 30 energy units, one per epoch. | Learning rate, stochastic gradient descent, and loss |
| 07 · Model Diagnostics | Find the weakest class, label three sample batches, and retrain. | Overfitting and confusion matrices |
| 08 · Central Vision Core | Combine filters, choose a pooling method, train, and deploy your model. | Validation and independent testing |

## How the model works

The final room trains a small CNN in the browser. Its 42 parameters learn from synthetic 8×8 images of horizontal, vertical, and diagonal lines.

```text
8×8 input → three 3×3 filters + bias → ReLU → 2×2 pooling
          → global average pooling → dense layer → three-class softmax
```

The model trains on 180 images. To deploy, reach at least **85% accuracy** and a cross-entropy loss of **0.40 or less** on 60 validation images. A separate set of 90 test images must also reach **85% accuracy**.

In Room 7, retraining changes both the number of examples and the number of epochs. The comparison illustrates a generalization gap, but it cannot isolate the effect of either change alone.

## Bilingual gameplay roadmap

The next goal is to let players switch between **Traditional Chinese and English** without losing their place in a room. Planned work includes translating device labels, objectives, hints, notebook experiments, and completion reports. A shared glossary will keep terms such as *kernel* (卷積核), *bias* (偏置), and *pooling* (池化) consistent across rooms.

## Explore the repository

| Path | Contents |
| --- | --- |
| [games/CNN-FPS-V3.3.html](games/CNN-FPS-V3.3.html) | Current eight-room game |
| [games/archive/](games/archive/) | Seven earlier standalone versions |
| [index.html](index.html) and [src/2d/](src/2d/) | Original 2D tutorial and its source files |
| [docs/](docs/) | [Product brief](docs/PRODUCT.md), [use cases](docs/AI維修員CNN解密_UseCase規格書_v1.2.txt), and [design notes](docs/design/) |
| [tests/playthrough.cjs](tests/playthrough.cjs) | Automated playthrough and screenshots |

### Earlier versions

Follow the project from the [2D tutorial](games/archive/CNN-demo.html) to the [isometric lab](games/archive/CNN-3D.html), [first-person prototype](games/archive/CNN-FPS.html), and [V2 training console](games/archive/CNN-FPS-V2.html). [V3](games/archive/CNN-FPS-V3.html) introduced three puzzle rooms, [V3.1](games/archive/CNN-FPS-V3.1.html) added interactive notebooks, and [V3.2](games/archive/CNN-FPS-V3.2.html) expanded the campaign to six rooms.

### Run the playthrough

With Node.js and Google Chrome installed, run these commands from the repository root.

```sh
npm install --no-save --package-lock=false playwright
node tests/playthrough.cjs
```

The script visits all eight rooms, opens notebooks, retries a failed scan, exhausts and resets training energy, and deploys the final model. It writes screenshots to `test-results/`. If you rearrange interactive objects, check the test’s click sequence.

### Publish with GitHub Pages

The [Pages workflow](.github/workflows/static.yml) runs when `main` changes. The site root opens the original 2D tutorial. The eight-room game lives at `games/CNN-FPS-V3.3.html`. The workflow also copies older files to the site root to preserve bookmarks. The [archived workflow](docs/workflows/pages.yml) is for reference only.
