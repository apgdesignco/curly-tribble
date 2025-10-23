// Cyber Scoreboard JavaScript
class CyberScoreboard {
    constructor() {
        this.data = null;
        this.init();
    }

    init() {
        // Initialize file upload
        const fileInput = document.getElementById('excel-upload');
        if (fileInput) {
            fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
        }

        // Initialize demo data
        this.loadDemoData();

        // Start background animations
        this.startBackgroundAnimations();
    }

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });

                // Read first sheet
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

                this.parseExcelData(jsonData);
                this.updateTicker('DATA LOADED SUCCESSFULLY // PROCESSING INFORMATION...');
            } catch (error) {
                console.error('Error reading Excel file:', error);
                this.updateTicker('ERROR LOADING DATA // PLEASE CHECK FILE FORMAT');
            }
        };
        reader.readAsArrayBuffer(file);
    }

    parseExcelData(jsonData) {
        // Expected Excel format:
        // Row 1: Headers
        // Row 2+: Data
        // Columns: Player1Name, Player1Score, Player1Wins, Player1Rank, Player2Name, Player2Score, Player2Wins, Player2Rank, [additional metrics...]

        if (jsonData.length < 2) {
            console.error('Not enough data in Excel file');
            return;
        }

        const headers = jsonData[0];
        const dataRow = jsonData[1]; // Use first data row

        // Parse competitor data
        const competitorData = {
            left: {
                name: dataRow[0] || 'PLAYER 1',
                score: parseInt(dataRow[1]) || 0,
                wins: parseInt(dataRow[2]) || 0,
                rank: dataRow[3] || '--',
                stats: []
            },
            right: {
                name: dataRow[4] || 'PLAYER 2',
                score: parseInt(dataRow[5]) || 0,
                wins: parseInt(dataRow[6]) || 0,
                rank: dataRow[7] || '--',
                stats: []
            },
            metrics: []
        };

        // Parse additional metrics (columns 8+)
        for (let i = 8; i < dataRow.length; i += 2) {
            if (dataRow[i] !== undefined) {
                competitorData.metrics.push({
                    label: headers[i] || `METRIC ${Math.floor(i/2)}`,
                    value: parseFloat(dataRow[i]) || 0,
                    max: parseFloat(dataRow[i + 1]) || 100
                });
            }
        }

        this.data = competitorData;
        this.updateScoreboard();
    }

    loadDemoData() {
        // Demo data for initial display
        this.data = {
            left: {
                name: 'CYBER WARRIOR',
                score: 8750,
                wins: 42,
                rank: 'S+',
                stats: []
            },
            right: {
                name: 'DIGITAL HUNTER',
                score: 8250,
                wins: 38,
                rank: 'S',
                stats: []
            },
            metrics: [
                { label: 'ATTACK POWER', value: 87, max: 100 },
                { label: 'DEFENSE', value: 92, max: 100 },
                { label: 'SPEED', value: 78, max: 100 },
                { label: 'ACCURACY', value: 95, max: 100 },
                { label: 'CRITICAL HIT', value: 68, max: 100 },
                { label: 'ENDURANCE', value: 84, max: 100 }
            ]
        };

        this.updateScoreboard();
    }

    updateScoreboard() {
        if (!this.data) return;

        // Animate updates
        this.animateCompetitor('left', this.data.left);
        this.animateCompetitor('right', this.data.right);
        this.updateMetricsPanels(this.data.metrics);
        this.updateTickerWithStats();
    }

    animateCompetitor(side, data) {
        // Update name
        const nameEl = document.getElementById(`${side}-name`);
        if (nameEl) {
            this.typewriterEffect(nameEl, data.name);
        }

        // Update avatar
        const avatarEl = document.getElementById(`${side}-avatar`);
        if (avatarEl) {
            const initial = avatarEl.querySelector('.avatar-initial');
            if (initial) {
                initial.textContent = data.name.charAt(0);
            }
        }

        // Update stats
        const statsEl = document.getElementById(`${side}-stats`);
        if (statsEl) {
            const statValues = statsEl.querySelectorAll('.stat-value');
            if (statValues.length >= 3) {
                this.animateNumber(statValues[0], data.wins);
                this.animateNumber(statValues[1], data.score);
                statValues[2].textContent = data.rank;
            }
        }

        // Update score
        const scoreEl = document.getElementById(`${side}-score`);
        if (scoreEl) {
            this.animateNumber(scoreEl, data.score, 2000);
        }
    }

    updateMetricsPanels(metrics) {
        if (!metrics || metrics.length === 0) return;

        const leftPanel = document.getElementById('left-metrics');
        const rightPanel = document.getElementById('right-metrics');

        if (!leftPanel || !rightPanel) return;

        // Clear existing metrics
        leftPanel.innerHTML = '';
        rightPanel.innerHTML = '';

        // Split metrics between panels
        const midPoint = Math.ceil(metrics.length / 2);
        const leftMetrics = metrics.slice(0, midPoint);
        const rightMetrics = metrics.slice(midPoint);

        // Populate left panel
        leftMetrics.forEach((metric, index) => {
            setTimeout(() => {
                leftPanel.appendChild(this.createMetricElement(metric));
            }, index * 100);
        });

        // Populate right panel
        rightMetrics.forEach((metric, index) => {
            setTimeout(() => {
                rightPanel.appendChild(this.createMetricElement(metric));
            }, index * 100);
        });
    }

    createMetricElement(metric) {
        const metricDiv = document.createElement('div');
        metricDiv.className = 'metric-item';

        const percentage = (metric.value / metric.max) * 100;

        metricDiv.innerHTML = `
            <span class="metric-label">${metric.label}</span>
            <div class="progress-bar">
                <div class="progress-fill" style="width: 0%"></div>
            </div>
            <span class="metric-value">0</span>
        `;

        // Animate after a short delay
        setTimeout(() => {
            const fill = metricDiv.querySelector('.progress-fill');
            const valueEl = metricDiv.querySelector('.metric-value');

            if (fill) {
                fill.style.width = `${percentage}%`;
            }

            if (valueEl) {
                this.animateNumber(valueEl, metric.value, 1000);
            }
        }, 50);

        return metricDiv;
    }

    animateNumber(element, target, duration = 1000) {
        const start = parseInt(element.textContent) || 0;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function
            const easeOutQuad = progress * (2 - progress);
            const current = Math.floor(start + (target - start) * easeOutQuad);

            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = target;
            }
        };

        requestAnimationFrame(animate);
    }

    typewriterEffect(element, text, speed = 100) {
        element.textContent = '';
        let index = 0;

        const type = () => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, speed);
            }
        };

        type();
    }

    updateTicker(message) {
        const ticker = document.getElementById('ticker-content');
        if (ticker) {
            ticker.textContent = message;
        }
    }

    updateTickerWithStats() {
        if (!this.data) return;

        const messages = [
            `${this.data.left.name} VS ${this.data.right.name}`,
            `CURRENT SCORE: ${this.data.left.score} - ${this.data.right.score}`,
            `TOTAL WINS: ${this.data.left.wins} - ${this.data.right.wins}`,
            `RANK STATUS: ${this.data.left.rank} VS ${this.data.right.rank}`,
            'SYSTEM OPTIMAL // DATA SYNCHRONIZED // COMBAT READY'
        ];

        let currentIndex = 0;

        const updateMessage = () => {
            this.updateTicker(messages[currentIndex]);
            currentIndex = (currentIndex + 1) % messages.length;
        };

        updateMessage();
        setInterval(updateMessage, 5000);
    }

    startBackgroundAnimations() {
        // Add random glitch effects
        setInterval(() => {
            const panels = document.querySelectorAll('.data-panel');
            panels.forEach(panel => {
                if (Math.random() < 0.1) {
                    panel.style.animation = 'none';
                    setTimeout(() => {
                        panel.style.animation = 'panelPulse 3s ease-in-out infinite';
                    }, 10);
                }
            });
        }, 3000);

        // Random score flicker
        setInterval(() => {
            const scores = document.querySelectorAll('.score-display');
            scores.forEach(score => {
                if (Math.random() < 0.15) {
                    score.style.opacity = '0.7';
                    setTimeout(() => {
                        score.style.opacity = '1';
                    }, 50);
                }
            });
        }, 2000);

        // VS text glitch
        setInterval(() => {
            const vsText = document.querySelector('.vs-text');
            if (vsText && Math.random() < 0.2) {
                const originalText = vsText.textContent;
                vsText.textContent = '\/S';
                setTimeout(() => {
                    vsText.textContent = originalText;
                }, 100);
            }
        }, 4000);
    }
}

// Initialize scoreboard when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new CyberScoreboard();
    });
} else {
    new CyberScoreboard();
}

// Export for use in other contexts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CyberScoreboard;
}
