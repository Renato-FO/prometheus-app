<p align="center">
<br />
<h1>🔥 Project Prometheus</h1>
<p>An AI-powered PC resource monitor that uses an LSTM neural network to forecast future system load.</p>
</p>

<p align="center">
  <a href="#">
    <img src="https://img.shields.io/badge/status-in%20development-orange?style=for-the-badge" alt="Status">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge" alt="License">
  </a>
</p>

---

## ✨ About The Project

Project Prometheus is a full-stack desktop application designed to serve as a comprehensive portfolio piece for AI/ML engineering roles. It demonstrates skills in system-level data collection, time-series analysis, neural network implementation, and modern application development.

The project is divided into three core components:

1.  **`sysmetrics` Library:** A standalone, cross-platform TypeScript library (published on NPM) responsible for fetching real-time and static hardware metrics without external dependencies.
2.  **Prometheus Desktop App:** A desktop UI built with Electron that serves as the user-facing dashboard for visualizing system metrics in real-time using dynamic charts.
3.  **The Oracle (AI Engine):** A Python-based engine featuring a Long Short-Term Memory (LSTM) model to analyze historical data and forecast future resource usage.

---

## 📋 Features

- **Real-time Monitoring:** Live dashboard displaying CPU, RAM, and GPU metrics with dynamic charts.
- **Detailed System Info:** Gathers static hardware information (CPU model, motherboard, GPU model).
- **Process Analysis:** Lists the top resource-consuming processes, aggregated by application.
- **AI-Powered Forecasting:** Utilizes an LSTM neural network to predict imminent performance spikes based on historical data patterns.
- **Data Logging:** Continuously logs system metrics to a `.csv` file, creating a dataset for model training.

---

## 🛠️ Built With

This project combines a modern frontend with a powerful data collection and AI backend.

- **Data Library:** [sysmetrics](https://www.npmjs.com/package/sysmetrics) (TypeScript, Node.js)
- **Desktop App:** Electron, HTML5, CSS3, Chart.js
- **AI Engine:** Python, TensorFlow / Keras, Pandas, Scikit-learn

---

## 📦 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v18+)
- Python (v3.9+)
- npm (comes with Node.js)

### Installation

1.  Clone the repo
    ```sh
    git clone [https://github.com/your_username/Prometheus-App.git](https://github.com/your_username/Prometheus-App.git)
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
3.  Set up the Python environment
    ```sh
    cd ai-engine
    python -m venv venv
    source venv/bin/activate  # On Windows: .\venv\Scripts\activate
    pip install -r requirements.txt
    ```
4.  Launch the application
    ```sh
    npm start
    ```

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` file for more information.
