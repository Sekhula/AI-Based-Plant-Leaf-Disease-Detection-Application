# 🍎 AI-Based Apple Leaf Disease Detection

This project is a machine learning system for identifying common diseases in apple plant leaves using deep learning and image classification. Built with TensorFlow and Flask, it allows farmers or researchers to upload images and receive real-time disease predictions with confidence scores.

---

## 📌 Features

- Detects 4 classes of apple leaf conditions:
  - 🍃 Apple Scab
  - 🖤 Black Rot
  - 🍂 Cedar Apple Rust
  - ✅ Healthy

- Convolutional Neural Network (CNN) powered by MobileNetV2
- Real-time Flask web interface for image upload and prediction
- Confidence scores shown with predictions
- Visual performance metrics after model training
- Can be adapted for Raspberry Pi edge deployment

---

## 🛠 Technologies Used

- Python 3.10
- TensorFlow 2.13
- Flask
- scikit-learn
- Matplotlib
- HTML/CSS (for dashboard UI)
- Jupyter Notebook (for prototyping)

---

## 📂 Project Structure

apple_disease_detection/
│
├── dataset/
│ ├── train/
│ └── test/
│
├── uploads/ # For uploaded images
├── templates/
│ └── index.html # Flask web interface
│
├── train_model.py # Trains the CNN model
├── app.py # Flask web server
├── apple_disease_model.h5 # Trained model file
├── README.md # This file
└── requirements.txt


---

## 🚀 Getting Started

### 🔧 Prerequisites

- Python 3.10 installed (not from Microsoft Store)
- CMD or Terminal access
- Recommended: Virtual environment

### 🧱 Step-by-Step Setup (Windows CMD)

```cmd
# 1. Navigate to your project folder
cd path\to\apple_disease_detection

# 2. Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate

# 3. Upgrade pip and install dependencies
pip install --upgrade pip
pip install tensorflow==2.13 flask matplotlib scikit-learn

📦 Dataset Preparation

dataset/
  ├── train/
  │   ├── Apple_scab/
  │   ├── Black_rot/
  │   ├── Rust/
  │   └── Healthy/
  └── test/
      ├── Apple_scab/
      ├── Black_rot/
      ├── Rust/
      └── Healthy/

# 🧠 Training the Model
### To train the MobileNetV2-based CNN model

`cmd: python train_model.py`

🌐 Running the Web App

cmd: `python app.py`

Then open your browser and visit:
http://127.0.0.1:5000
